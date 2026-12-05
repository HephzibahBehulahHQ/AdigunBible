"""Run bounded local-AI meaning triage on pending standalone verse drafts.

This report flags possible errors; it never approves or imports Scripture.
"""

import argparse
import hashlib
import json
import re
import runpy
import sys
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GENERATE = runpy.run_path(str(ROOT / 'scripts/standalone-versions.py'))
LOCAL_URL = 'http://127.0.0.1:8080/v1/chat/completions'
DEFAULT_MODEL = 'qwen3-14b'
AUDIT_PROMPT_VERSION = 2


def verse_hash(text):
    return hashlib.sha256(text.encode('utf-8')).hexdigest()


def parse_audit(content):
    if isinstance(content, str):
        content = json.loads(content.removeprefix('```json').removeprefix('```').removesuffix('```').strip())
    if (not isinstance(content, dict) or type(content.get('faithful')) is not bool
            or not isinstance(content.get('issues'), list)
            or any(not isinstance(issue, str) or not issue.strip() or len(issue) > 400
                   for issue in content['issues'])):
        raise ValueError('Malformed local meaning audit')
    return {'modelClaimsFaithful': content['faithful'],
            'flagged': not content['faithful'] or bool(content['issues']),
            'issues': content['issues']}


def audit_verse(url, model, source, candidate, previous=''):
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme != 'http' or parsed.hostname not in ('127.0.0.1', 'localhost'):
        raise ValueError('Audit model URL must use loopback HTTP')
    plain = candidate
    for emoji in GENERATE['PALETTE']:
        plain = plain.replace(emoji, '')
    body = json.dumps({
        'model': model,
        'messages': [
            {'role': 'system', 'content': (
                'Compare exactly one Scripture source verse with a draft. Allow equivalent '
                'Nigerian Pidgin or Gen Z paraphrase. Flag changed speakers or referents, missing '
                'or invented claims, commands, negations, and promises. Ignore style-only differences. '
                'Use the previous verse only to identify a speaker or referent; audit only the target verse. '
                'Return only JSON: {"faithful":true/false,"issues":["..."]}. Do not rewrite the verse.')},
            {'role': 'user', 'content': f'Previous source context: {previous}\nSource: {source}\nDraft: {plain}'},
        ],
        'max_tokens': 400,
        'temperature': 0,
        'chat_template_kwargs': {'enable_thinking': False},
    }).encode('utf-8')
    request = urllib.request.Request(url, data=body, headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(request, timeout=360) as response:
        result = json.load(response)
    return parse_audit(result['choices'][0]['message']['content'])


def save(path, document):
    path.parent.mkdir(parents=True, exist_ok=True)
    pending = path.with_suffix('.json.tmp')
    pending.write_text(json.dumps(document, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    pending.replace(path)


def fresh_results(results, verses):
    hashes = {row['number']: verse_hash(row['text']) for row in verses}
    return {row['number']: row for row in results
            if hashes.get(row['number']) == row.get('draftSha256')
            and row.get('auditPromptVersion') == AUDIT_PROMPT_VERSION}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--mode', choices=('pidgin', 'genz'), required=True)
    parser.add_argument('--book', required=True)
    parser.add_argument('--chapter', type=int, required=True)
    parser.add_argument('--verses', help='Comma-separated existing verse numbers')
    parser.add_argument('--max-requests', type=int, default=1)
    parser.add_argument('--model', default=DEFAULT_MODEL)
    parser.add_argument('--local-url', default=LOCAL_URL)
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args(argv)
    book = args.book.upper()
    if not re.fullmatch(r'[A-Z0-9]{3}', book) or args.chapter < 1 or args.max_requests < 1:
        parser.error('Invalid book, chapter, or request cap')
    if args.verses and not re.fullmatch(r'\d+(,\d+)*', args.verses):
        parser.error('--verses must be comma-separated numbers')
    source = GENERATE['load_source']()
    key = (book, args.chapter)
    if key not in source:
        parser.error('Unknown source chapter')
    path = ROOT / 'data/standalone-drafts' / args.mode / book / f'{args.chapter}.json'
    draft = json.loads(path.read_text(encoding='utf-8'))
    originals = source[key]
    if (draft.get('reviewStatus') != 'pending' or draft.get('mode') != args.mode
            or draft.get('book') != book or draft.get('chapter') != args.chapter
            or draft.get('sourceSha256') != GENERATE['source_hash'](originals)):
        raise ValueError('Stale or non-pending draft')
    rows = draft.get('verses', [])
    GENERATE['validate_rows'](rows, [row['number'] for row in rows], originals, args.mode)
    wanted = {int(number) for number in args.verses.split(',')} if args.verses else {row['number'] for row in rows}
    if not wanted <= {row['number'] for row in rows}:
        parser.error('Selected verse is missing from this draft')
    selected = [row for row in rows if row['number'] in wanted]
    report_path = ROOT / 'data/standalone-audits' / args.mode / book / f'{args.chapter}.json'
    report = json.loads(report_path.read_text(encoding='utf-8')) if report_path.exists() else {
        'schemaVersion': 1, 'book': book, 'chapter': args.chapter, 'mode': args.mode,
        'sourceSha256': draft['sourceSha256'], 'model': args.model,
        'reviewStatus': 'ai-triage-only', 'note': 'Model output is not editorial approval.',
        'results': [],
    }
    if (report.get('sourceSha256') != draft['sourceSha256'] or report.get('model') != args.model
            or report.get('reviewStatus') != 'ai-triage-only'):
        raise ValueError('Stale or wrong-model audit report')
    current = fresh_results(report['results'], rows)
    pending = [row for row in selected if current.get(row['number'], {}).get('draftSha256') != verse_hash(row['text'])]
    print(json.dumps({'book': book, 'chapter': args.chapter, 'mode': args.mode,
                      'selected': len(selected), 'pending': len(pending), 'request_cap': args.max_requests}))
    if args.dry_run:
        return 0
    if len(current) != len(report['results']):
        report['results'] = [current[number] for number in sorted(current)]
        save(report_path, report)
    requests = 0
    for row in pending:
        if requests >= args.max_requests:
            break
        number = row['number']
        result = audit_verse(args.local_url, args.model, originals[number], row['text'],
                             originals.get(number - 1, ''))
        requests += 1
        current[number] = {'number': number, 'draftSha256': verse_hash(row['text']), **result,
                           'auditPromptVersion': AUDIT_PROMPT_VERSION,
                           'auditedAt': datetime.now(timezone.utc).isoformat()}
        report['results'] = [current[number] for number in sorted(current)]
        save(report_path, report)
    print(json.dumps({'requests_used': requests, 'audited': len(report['results']),
                      'remaining_selected': len(pending) - requests,
                      'reviewStatus': 'ai-triage-only'}))
    return 0


if __name__ == '__main__':
    sys.exit(main())
