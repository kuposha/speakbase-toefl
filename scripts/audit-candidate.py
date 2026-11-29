#!/usr/bin/env python3
"""Read-only candidate ZIP inventory and Git baseline comparison; never imports files."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import stat
import subprocess
import sys
import zipfile

MAX_TOTAL = 512 * 1024 * 1024
MAX_ENTRY = 64 * 1024 * 1024
PRIVATE_DIRS = {'.git', 'sources', 'источники', 'private', 'backups', 'node_modules', '_site', 'qa', '__pycache__'}
PRIVATE_SUFFIX = {'.pdf', '.csv', '.pem', '.key', '.p12', '.pfx', '.sqlite', '.sqlite3', '.db', '.zip', '.7z'}


def checked_name(raw):
    name = raw.rstrip('/')
    if not name or '\\' in name or name.startswith('/') or ':' in name or any(ord(c) < 32 for c in name):
        raise ValueError(f'Unsafe archive name: {raw!r}')
    parts = name.split('/')
    if any(p in ('', '.', '..') or p.endswith((' ', '.')) or p.split('.')[0].upper() in {'CON','PRN','AUX','NUL',*(f'COM{i}' for i in range(1,10)),*(f'LPT{i}' for i in range(1,10))} for p in parts):
        raise ValueError(f'Unsafe archive name: {raw!r}')
    return name


def review_only(name):
    p = PurePosixPath(name)
    lower = [s.casefold() for s in p.parts]
    return (any(s in PRIVATE_DIRS or s.startswith('.env') for s in lower)
            or p.suffix.casefold() in PRIVATE_SUFFIX
            or any(t in lower[-1] for t in ('secret', 'credential', 'token', 'password', 'real-account', 'backup')))


def baseline(repo, ref):
    result = subprocess.check_output(['git', '-C', str(repo), 'ls-tree', '-r', '-z', ref])
    files = {}
    for row in result.split(b'\0'):
        if not row:
            continue
        meta, name = row.split(b'\t', 1)
        mode, kind, oid = meta.decode('ascii').split()
        if kind == 'blob':
            files[name.decode('utf-8', 'surrogateescape')] = (oid, mode)
    return files


def audit(archive, repo, ref):
    old = baseline(repo, ref)
    with zipfile.ZipFile(archive) as z:
        entries = []
        all_names = set()
        total = 0
        for i in z.infolist():
            name = checked_name(i.filename)
            folded = name.casefold()
            if folded in all_names:
                raise ValueError(f'Duplicate/case-colliding archive path: {name!r}')
            all_names.add(folded)
            mode = (i.external_attr >> 16) & 0xFFFF
            if stat.S_IFMT(mode) not in (0, stat.S_IFREG, stat.S_IFDIR):
                raise ValueError(f'Non-regular archive entry: {name!r}')
            if i.flag_bits & 1:
                raise ValueError(f'Encrypted archive entry: {name!r}')
            if i.is_dir():
                continue
            total += i.file_size
            if i.file_size > MAX_ENTRY or total > MAX_TOTAL:
                raise ValueError('Uncompressed size limit exceeded')
            entries.append((name, i))
        names = {name for name, _ in entries}
        root = ''
        if 'index.html' not in names:
            prefixes = {n.split('/')[0] for n in names}
            if len(prefixes) == 1:
                root = next(iter(prefixes)) + '/'
            if not root or root + 'index.html' not in names:
                raise ValueError('No unambiguous application root (index.html)')
        report = {'baseline': ref, 'baseline_commit': subprocess.check_output(['git','-C',str(repo),'rev-parse',ref],text=True).strip(), 'archive_root': root, 'uncompressed_bytes': total, 'added': [], 'changed': [], 'unchanged': [], 'review_only': [], 'baseline_only_preserve': []}
        seen = set()
        for raw, i in entries:
            name = raw[len(root):]
            seen.add(name)
            data = z.read(i)  # Reads to EOF; zipfile validates CRC.
            if review_only(name):
                report['review_only'].append(name)
                continue
            prev = old.get(name)
            if prev is None:
                report['added'].append(name)
                continue
            algorithm = 'sha256' if len(prev[0]) == 64 else 'sha1'
            h = hashlib.new(algorithm)
            h.update(f'blob {len(data)}\0'.encode('ascii'))
            h.update(data)
            category = 'unchanged' if h.hexdigest() == prev[0] and prev[1] in ('100644','100755') else 'changed'
            report[category].append(name)
        report['baseline_only_preserve'] = sorted(set(old) - seen)
        for value in report.values():
            if isinstance(value, list):
                value.sort()
        report['counts'] = {key: len(value) for key, value in report.items() if isinstance(value, list)}
        report['import_approved'] = False
        report['note'] = 'Inventory only. Not a security audit or permission to publish. Do not remove baseline-only files; review every proposed change, license, secret and runtime dependency.'
        return report


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('archive', type=Path)
    p.add_argument('--repo', type=Path, default=Path.cwd())
    p.add_argument('--ref', default='HEAD')
    a = p.parse_args()
    try:
        result = audit(a.archive, a.repo, a.ref)
    except (OSError, ValueError, RuntimeError, zipfile.BadZipFile, subprocess.CalledProcessError) as e:
        print(f'Audit failed: {e}', file=sys.stderr)
        return 1
    print(json.dumps(result, indent=2, ensure_ascii=True))
    return 0


if __name__ == '__main__':
    sys.exit(main())
