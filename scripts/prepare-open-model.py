"""Download only the pinned public GGUF weights; never upload source or drafts."""
import argparse
import hashlib
import json
import shutil
from pathlib import Path
import urllib.request

MODEL = json.loads((Path(__file__).parent / 'open-model.json').read_text())

def valid(path):
    if not path.is_file() or path.stat().st_size != MODEL['size']:
        return False
    with path.open('rb') as handle:
        return hashlib.file_digest(handle, 'sha256').hexdigest() == MODEL['sha256']

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--directory', type=Path, required=True)
    args = parser.parse_args()
    args.directory.mkdir(parents=True, exist_ok=True)
    target = args.directory / MODEL['filename']
    if valid(target):
        print('Pinned open model is already verified.')
        return
    if shutil.disk_usage(args.directory).free < MODEL['size'] + 512 * 1024 * 1024:
        raise RuntimeError('Not enough disk space for the pinned model and safety margin')
    partial = target.with_suffix('.partial')
    url = f'https://huggingface.co/{MODEL["repository"]}/resolve/{MODEL["revision"]}/{MODEL["filename"]}'
    try:
        with urllib.request.urlopen(url, timeout=120) as response, partial.open('wb') as output:
            count = 0
            while chunk := response.read(1024 * 1024):
                count += len(chunk)
                if count > MODEL['size']:
                    raise ValueError('Model download exceeds the pinned file size')
                output.write(chunk)
        if not valid(partial):
            raise ValueError('Model download does not match the pinned size and SHA-256')
        partial.replace(target)
        print('Verified open model: ' + MODEL['id'])
    finally:
        partial.unlink(missing_ok=True)

if __name__ == '__main__':
    main()
