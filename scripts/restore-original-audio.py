"""Restore original tracked audio into an isolated candidate from a local Git object tree.
No network access, no changes to source checkout, no overwriting existing different files.
"""
from pathlib import Path, PurePosixPath
import argparse, hashlib, io, json, re, subprocess, zipfile

# Read-only GitHub main audio tree verified 2026-11-28. This is a Git tree SHA,
# not a commit SHA. New Speaking29 recordings are deliberately not part of it.
ORIGINAL_TREE = 'e9c3806dcd07d6734f5e0f07eb2e2a00b5e018c5'

def git(repo, *args):
    return subprocess.check_output(['git', '-C', str(repo), *args], stderr=subprocess.PIPE)

def blob_sha(data):
    return hashlib.sha1(f'blob {len(data)}\0'.encode() + data).hexdigest()

def restore_tree(source, target, tree, expected):
    source, target = source.resolve(), target.resolve()
    if source == target or source in target.parents or target in source.parents:
        raise ValueError('Use a separate candidate directory outside the source repository.')
    tracked = {}
    for row in git(source, 'ls-tree', '-r', '-z', tree).split(b'\0'):
        if not row:
            continue
        meta, raw = row.split(b'\t', 1)
        mode, kind, oid = meta.decode('ascii').split()
        name = raw.decode('utf-8')
        if mode not in ('100644', '100755') or kind != 'blob' or not re.fullmatch(r'(?:exam-(?:listening|speaking)/)?[0-9]+-[0-9]+\.(?:mp3|wav)', name):
            raise ValueError(f'Unexpected audio tree entry: {name}')
        tracked[name] = oid
    if set(tracked) != set(expected):
        missing, extra = set(expected)-set(tracked), set(tracked)-set(expected)
        raise ValueError(f'Audio tree differs from expected paths: missing={len(missing)}, extra={len(extra)}')
    # Git supplies the tracked blob bytes, even if the source working tree is modified.
    archive = git(source, 'archive', '--format=zip', tree)
    audio = target / 'audio'
    if audio.is_symlink():
        raise ValueError('Audio target is a symlink.')
    planned = []
    with zipfile.ZipFile(io.BytesIO(archive)) as z:
        files = [x.filename for x in z.infolist() if not x.is_dir()]
        if len(files) != len(tracked) or set(files) != set(tracked):
            raise ValueError('Git archive has unexpected files.')
        for name, oid in tracked.items():
            data = z.read(name)
            if blob_sha(data) != oid:
                raise ValueError(f'Git blob mismatch: {name}')
            dest = audio.joinpath(*PurePosixPath(name).parts)
            if any(p.is_symlink() for p in (dest, *dest.parents) if p == audio or audio in p.parents):
                raise ValueError(f'Symlink in destination: {dest}')
            if dest.exists():
                if not dest.is_file() or blob_sha(dest.read_bytes()) != oid:
                    raise ValueError(f'Refusing to overwrite different file: {dest}')
            else:
                planned.append((dest, data))
    # Complete validation before any writes. Use exclusive creation and roll back only our files.
    created=[]
    try:
        for dest, data in planned:
            dest.parent.mkdir(parents=True, exist_ok=True)
            with dest.open('xb') as f:
                created.append(dest)
                f.write(data)
    except BaseException:
        for dest in reversed(created):
            dest.unlink(missing_ok=True)
        raise
    return {'tree':tree,'verified':len(tracked),'copied':len(created),'alreadyPresent':len(tracked)-len(created)}

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--source-repo',type=Path,required=True,help='Existing local SpeakBase Git repository; read-only')
    ap.add_argument('--target',type=Path,default=Path(__file__).resolve().parents[1],help='Separate candidate root')
    a=ap.parse_args();target=a.target.resolve()
    if not (target/'exam-studio.js').is_file():
        ap.error('Target must be the extracted candidate root, not its parent.')
    inventory=subprocess.run(['node',str(target/'scripts/exam-audio-inventory.cjs')],cwd=target,capture_output=True,text=True)
    if inventory.returncode not in (0,1):
        raise SystemExit(inventory.stderr)
    rows=json.loads(inventory.stdout)['rows']
    expected={r['path'][len('audio/'):] for r in rows if not r['path'].startswith('audio/exam-speaking-29/')}
    expected.update(f'{i}-{j}.mp3' for i in range(4) for j in range(2))
    if len(expected)!=968:
        raise SystemExit('Unexpected original audio path count')
    try:
        result=restore_tree(a.source_repo,target,ORIGINAL_TREE,expected)
    except subprocess.CalledProcessError as e:
        raise SystemExit('The pinned Git audio tree is unavailable locally. Check repository and fetch the original main branch yourself, then retry. No source changes made.\n'+e.stderr.decode(errors='replace'))
    print(json.dumps(result,ensure_ascii=False))
    print('Original audio restored. Generate and review the separate Speaking29 files before release.')

if __name__=='__main__':
    main()
