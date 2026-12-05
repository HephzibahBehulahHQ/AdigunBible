"""Generate resumable, unreviewed Pidgin or AdigunBible Gen Z chapter drafts.

Uses the owner's local KJV reference in bible.zip. Drafts are never imported into
the reader by this command; meaning and voice review must approve them first.
The default provider runs a pinned open model locally without an AI API key.
Cloudflare is optional; its credentials are never written to disk.
"""

import argparse
import hashlib
import json
import os
import re
import sys
import urllib.error
import urllib.request
import zipfile
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LOCAL_MODEL = json.loads((ROOT / 'scripts/open-model.json').read_text())
MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast'
MODES = ('pidgin', 'genz')
PALETTE = ('❤️', '🙏', '✨', '🔥', '🫶', '🌍', '😭', '👀', '💯', '🕊️')
WORD = re.compile(r"[^\W_]+(?:['’\-][^\W_]+)*", re.UNICODE)
LINE = re.compile(r'^(.+?) (\d+):(\d+) --> (.+)$')
ENTRY = re.compile(r'^bible/(.+)/Chapter (\d+)\.txt$')


def load_source(base_path=ROOT / 'data/base/adigunbible_mix.json', zip_path=ROOT / 'bible.zip'):
    base = json.loads(base_path.read_text(encoding='utf-8'))
    names = {row['book'].casefold(): row['bookCode'] for row in base}
    expected = defaultdict(dict)
    for row in base:
        key = (row['bookCode'], row['chapter'])
        if row['verse'] in expected[key]:
            raise ValueError(f'Duplicate reader reference {key}:{row["verse"]}')
        expected[key][row['verse']] = row['versions']['mix']
    source = defaultdict(dict)
    with zipfile.ZipFile(zip_path) as archive:
        for path in archive.namelist():
            match = ENTRY.fullmatch(path)
            if not match:
                continue
            book_name, chapter = match.group(1), int(match.group(2))
            book = names.get(book_name.casefold())
            if book is None:
                raise ValueError(f'Unexpected source book {book_name}')
            key = (book, chapter)
            for line_number, line in enumerate(archive.read(path).decode('utf-8-sig').splitlines(), 1):
                if not line.strip():
                    continue
                verse_match = LINE.fullmatch(line.strip())
                if not verse_match:
                    raise ValueError(f'Malformed source line {path}:{line_number}')
                number = int(verse_match.group(3))
                if int(verse_match.group(2)) != chapter or number in source[key]:
                    raise ValueError(f'Duplicate or misplaced source verse {path}:{line_number}')
                source[key][number] = verse_match.group(4).strip()
    if set(expected) != set(source):
        raise ValueError(f'Chapter sets differ: reader {len(expected)}, source {len(source)}')
    for key, verses in expected.items():
        if set(verses) != set(source[key]):
            raise ValueError(f'Verse numbers differ at {key}')
    if len(base) != 31102 or len(source) != 1189:
        raise ValueError(f'Unexpected corpus size: {len(base)} verses, {len(source)} chapters')
    return source


def source_hash(verses):
    canonical = json.dumps(verses, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
    return hashlib.sha256(canonical.encode('utf-8')).hexdigest()


def prompt_for(mode):
    common = ('Preserve every claim, negation, condition, name, speaker, command, promise, image, '
              'and verse boundary. Do not invent speech, events, or commentary. '
              'Use the provided source verses for meaning only; do not copy any existing Pidgin Bible '
              'or another Gen Z Bible edition. Return JSON: {"verses":[{"number":1,"text":"..."}]}. '
              'Keep exactly the input verse numbers and order. Pair every word with one fitting emoji '
              'from ❤️ 🙏 ✨ 🔥 🫶 🌍 😭 👀 💯 🕊️.')
    if mode == 'pidgin':
        return ('Write fresh, idiomatic Nigerian Pidgin English Scripture for a standalone reading view. '
                'Use natural Pidgin grammar and vocabulary throughout each whole verse, not English '
                'with one Pidgin word added. Keep solemn passages serious and divine speech authoritative. ' + common)
    return ('Write fresh, vivid AdigunBible Gen Z English Scripture for a standalone reading view. '
            'Use conversational rhythm, natural slang, mood, and emotional weight throughout each verse. '
            'Do not use Yoruba, Hebrew, German, Pidgin, or wording from the separate Adigun-AiBible edition. '
            'Keep solemn passages serious and divine speech authoritative. ' + common)


def validate_rows(rows, wanted, originals, mode):
    if not isinstance(rows, list) or [row.get('number') for row in rows if isinstance(row, dict)] != wanted or len(rows) != len(wanted):
        raise ValueError('Model changed the verse numbers or order')
    cleaned = []
    for row in rows:
        number, text = row['number'], row.get('text')
        if not isinstance(text, str) or not text.strip() or len(text) > 4000:
            raise ValueError(f'Empty or oversized generated verse {number}')
        text = text.strip()
        if text.casefold() == originals[number].casefold():
            raise ValueError(f'Source text copied at verse {number}')
        words = list(WORD.finditer(text))
        if [word.group().casefold() for word in words] == [word.group().casefold() for word in WORD.finditer(originals[number])]:
            raise ValueError(f'Source wording merely decorated at verse {number}')
        if not words or any(not text[match.end():].startswith(PALETTE) for match in words):
            raise ValueError(f'Word-level emoji coverage failed at verse {number}')
        if mode == 'genz' and re.search(r'[\u0590-\u05ff\u0600-\u06ff]', text):
            raise ValueError(f'Non-English script in Gen Z verse {number}')
        cleaned.append({'number': number, 'text': text})
    return cleaned


def load_local_model(path):
    path = Path(path)
    if not path.is_file() or path.stat().st_size != LOCAL_MODEL['size']:
        raise ValueError('Run scripts/prepare-open-model.py to fetch the pinned local model first')
    with path.open('rb') as handle:
        if hashlib.file_digest(handle, 'sha256').hexdigest() != LOCAL_MODEL['sha256']:
            raise ValueError('The local model does not match its pinned SHA-256')
    from llama_cpp import Llama
    return Llama(model_path=str(path), n_ctx=8192, n_batch=128,
                 n_threads=min(4, os.cpu_count() or 2), n_gpu_layers=0,
                 seed=42, verbose=False)


def run_local(model, instruction, verses):
    token = {'type': 'object', 'required': ['word', 'emoji'], 'additionalProperties': False,
             'properties': {'word': {'type': 'string', 'pattern': "^[A-Za-z0-9’'-]+$"},
                            'emoji': {'type': 'string', 'enum': list(PALETTE)},
                            'prefix': {'type': 'string', 'enum': ['', '“', '"', '(']},
                            'punctuation': {'type': 'string', 'enum': ['', ',', '.', '!', '?', ';', ':', '—', '…', '.”', '!”', '?”', ')']}}}
    schema = {'type': 'object', 'required': ['verses'], 'additionalProperties': False,
              'properties': {'verses': {'type': 'array', 'minItems': len(verses),
              'maxItems': len(verses), 'items': {'type': 'object',
              'required': ['number', 'words'], 'additionalProperties': False,
              'properties': {'number': {'type': 'integer', 'enum': [row['number'] for row in verses]},
                             'words': {'type': 'array', 'minItems': 1, 'maxItems': 200, 'items': token}}}}}}
    instruction = instruction.replace('Return JSON: {"verses":[{"number":1,"text":"..."}]}.',
        'Return the required JSON words arrays. Each word entry contains one rewritten word and its fitting emoji, with optional prefix and punctuation. Do not copy the source wording.')
    result = model.create_chat_completion(messages=[
        {'role': 'system', 'content': instruction},
        {'role': 'user', 'content': json.dumps(verses, ensure_ascii=False)},
    ], temperature=0.2, max_tokens=min(6000, 1000 * len(verses) + 600),
       response_format={'type': 'json_object', 'schema': schema})
    document = json.loads(result['choices'][0]['message']['content'])
    if not isinstance(document, dict) or not isinstance(document.get('verses'), list):
        raise ValueError('Local model did not return verse rows')
    rows = []
    for verse in document['verses']:
        words = verse.get('words')
        if not isinstance(words, list) or not words:
            raise ValueError('Local model did not return structured word/emoji pairs')
        parts = []
        for entry in words:
            word, emoji = entry.get('word'), entry.get('emoji')
            prefix, punctuation = entry.get('prefix', ''), entry.get('punctuation', '')
            if (not isinstance(word, str) or not WORD.fullmatch(word) or emoji not in PALETTE
                    or prefix not in token['properties']['prefix']['enum']
                    or punctuation not in token['properties']['punctuation']['enum']):
                raise ValueError('Invalid local word/emoji pair')
            parts.append(prefix + word + emoji + punctuation)
        rows.append({'number': verse.get('number'), 'text': ' '.join(parts)})
    return rows


def run_cloudflare(account, token, model, instruction, verses):
    body = json.dumps({
        'messages': [
            {'role': 'system', 'content': instruction},
            {'role': 'user', 'content': json.dumps(verses, ensure_ascii=False)},
        ],
        'max_tokens': 2600,
        'temperature': 0.2,
        'response_format': {'type': 'json_object'},
    }).encode('utf-8')
    url = f'https://api.cloudflare.com/client/v4/accounts/{account}/ai/run/{model}'
    request = urllib.request.Request(url, data=body, headers={
        'Authorization': f'Bearer {token}', 'Content-Type': 'application/json',
    })
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            payload = json.load(response)
    except urllib.error.HTTPError as error:
        if error.code == 401:
            raise RuntimeError('Cloudflare AI returned HTTP 401; the token needs account-scoped Workers AI Read or Write permission') from error
        raise RuntimeError(f'Cloudflare AI returned HTTP {error.code}') from error
    if not payload.get('success'):
        raise RuntimeError(f'Cloudflare AI failed: {payload.get("errors", [])}')
    output = payload.get('result', {}).get('response')
    if isinstance(output, str):
        output = json.loads(output.removeprefix('```json').removeprefix('```').removesuffix('```').strip())
    return output.get('verses') if isinstance(output, dict) else output


def save_draft(path, document):
    path.parent.mkdir(parents=True, exist_ok=True)
    pending = path.with_suffix('.json.tmp')
    pending.write_text(json.dumps(document, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    pending.replace(path)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--mode', choices=MODES, required=True)
    parser.add_argument('--book', help='Three-character reader book code, e.g. GEN')
    parser.add_argument('--chapter', type=int)
    parser.add_argument('--max-requests', type=int, default=1, help='Explicit generation batch cap per run (default: 1)')
    parser.add_argument('--chunk-size', type=int, default=6)
    parser.add_argument('--dry-run', action='store_true')
    parser.add_argument('--model', default=MODEL)
    parser.add_argument('--provider', choices=('local', 'cloudflare'), default='local')
    parser.add_argument('--model-path', type=Path, default=ROOT / 'work/open-model' / LOCAL_MODEL['filename'])
    args = parser.parse_args(argv)
    if args.max_requests < 1 or not 1 <= args.chunk_size <= 8:
        parser.error('max-requests must be positive and chunk-size must be 1..8')
    if args.chapter and not args.book:
        parser.error('--chapter requires --book')
    source = load_source()
    book_filter = args.book.upper() if args.book else None
    targets = sorted(key for key in source if
                     (not book_filter or key[0] == book_filter) and
                     (not args.chapter or key[1] == args.chapter))
    if not targets:
        parser.error('No matching source chapters')
    print(json.dumps({'mode': args.mode, 'chapters': len(targets),
                      'source_verses': sum(len(source[key]) for key in targets),
                      'request_cap': args.max_requests, 'provider': args.provider, 'dry_run': args.dry_run}))
    if args.dry_run:
        return 0
    token = os.environ.get('CLOUDFLARE_API_TOKEN')
    account = os.environ.get('CLOUDFLARE_ACCOUNT_ID')
    if args.provider == 'cloudflare' and (not token or not account):
        raise RuntimeError('Cloudflare AI credentials are not available in the environment')
    local = load_local_model(args.model_path) if args.provider == 'local' else None
    model_id = LOCAL_MODEL['id'] if args.provider == 'local' else args.model
    requests = 0
    for book, chapter in targets:
        originals = source[(book, chapter)]
        path = ROOT / 'data/standalone-drafts' / args.mode / book / f'{chapter}.json'
        document = (json.loads(path.read_text(encoding='utf-8')) if path.exists() else {
            'schemaVersion': 1, 'book': book, 'chapter': chapter, 'mode': args.mode,
            'source': 'local bible.zip', 'sourceSha256': source_hash(originals),
            'model': model_id, 'provider': args.provider,
            'modelSha256': LOCAL_MODEL['sha256'] if args.provider == 'local' else None,
            'modelRevision': LOCAL_MODEL['revision'] if args.provider == 'local' else None,
            'reviewStatus': 'pending', 'verses': [],
        })
        if (document.get('sourceSha256') != source_hash(originals)
                or document.get('mode') != args.mode
                or document.get('book') != book
                or document.get('chapter') != chapter
                or document.get('reviewStatus') != 'pending'
                or document.get('provider', 'cloudflare') != args.provider
                or document.get('model') != model_id):
            raise ValueError(f'Stale or wrong-mode draft: {path}')
        existing = document.get('verses', [])
        completed = [row['number'] for row in existing if isinstance(row, dict) and 'number' in row]
        if (len(completed) != len(existing) or len(set(completed)) != len(completed)
                or not set(completed) <= set(originals)):
            raise ValueError(f'Invalid existing verse numbers: {path}')
        validate_rows(existing, completed, originals, args.mode)
        missing = [number for number in sorted(originals) if number not in completed]
        for offset in range(0, len(missing), args.chunk_size):
            if requests >= args.max_requests:
                print(json.dumps({'requests_used': requests, 'next': f'{book} {chapter}', 'status': 'request cap reached'}))
                return 0
            batch = missing[offset:offset + args.chunk_size]
            payload = [{'number': number, 'text': originals[number]} for number in batch]
            generated = (run_local(local, prompt_for(args.mode), payload) if local is not None
                         else run_cloudflare(account, token, args.model, prompt_for(args.mode), payload))
            document['verses'].extend(validate_rows(generated, batch, originals, args.mode))
            document['verses'].sort(key=lambda row: row['number'])
            save_draft(path, document)
            requests += 1
        print(json.dumps({'book': book, 'chapter': chapter, 'generated_verses': len(document['verses']),
                          'source_verses': len(originals), 'reviewStatus': 'pending'}))
    print(json.dumps({'requests_used': requests, 'status': 'draft generation complete'}))
    return 0


if __name__ == '__main__':
    sys.exit(main())
