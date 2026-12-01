"""Verify an independent Storage re-export against a pre-backup inventory.

Only compare private local exports laid out as bucket/owner/object. Keep the
manifest alongside the encrypted backup. Never put it in a public CI artifact.
"""
import argparse
import hashlib
import json
import os
import stat
import tempfile
from pathlib import Path


def inventory(root):
    if root.is_symlink() or not root.is_dir():
        raise ValueError("Expected an export directory")
    result = {}
    pending = [root]
    while pending:
        for path in pending.pop().iterdir():
            mode = path.lstat().st_mode
            if stat.S_ISDIR(mode):
                pending.append(path)
                continue
            if not stat.S_ISREG(mode):
                raise ValueError("Unsupported entry in export")
            with path.open("rb") as stream:
                size = os.fstat(stream.fileno()).st_size
                digest = hashlib.file_digest(stream, "sha256").hexdigest()
            result[path.relative_to(root).as_posix()] = [size, digest]
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["capture", "verify"])
    parser.add_argument("directory", type=Path)
    parser.add_argument("manifest", type=Path)
    parser.add_argument("--expected-count", type=int, required=True,
                        help="Independent count from the database snapshot")
    args = parser.parse_args()
    if args.manifest.resolve().is_relative_to(args.directory.resolve()):
        parser.error("Keep the manifest outside the export directory")
    records = inventory(args.directory)
    if len(records) != args.expected_count:
        parser.error("Object count differs from the snapshot")
    payload = {"version": 1, "objects": records}
    if args.action == "capture":
        with tempfile.NamedTemporaryFile(mode="w", dir=args.manifest.parent,
                                         delete=False) as tmp:
            try:
                json.dump(payload, tmp, sort_keys=True)
                tmp.flush()
                os.fsync(tmp.fileno())
                os.link(tmp.name, args.manifest)
            finally:
                os.unlink(tmp.name)
    elif json.loads(args.manifest.read_text()) != payload:
        parser.error("Restored object names, sizes or SHA-256 digests differ")
    print(f"{args.action}: {len(records)} private objects verified")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError):
        raise SystemExit("Verification failed. Check private exports and manifest.")
