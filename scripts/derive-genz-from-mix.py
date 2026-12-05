"""Prepare unreviewed standalone Gen Z candidates from owned mixed text and verse glosses.

This never changes the reader or approved version data. Only verses with a
contextual reader gloss are candidates; every result still needs editorial review.
"""

import argparse
import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PALETTE = ('❤️', '🙏', '✨', '🔥', '🫶', '🌍', '😭', '👀', '💯', '🕊️')
WORD = re.compile(r"[^\W_]+(?:['’\-][^\W_]+)*", re.UNICODE)


def plain_text(text):
    for emoji in PALETTE:
        text = text.replace(emoji, '')
    return text


def replace_glosses(mix, glosses):
    """Use only that verse's contextual meanings; return unresolved phrases."""
    text = plain_text(mix)
    ordered = sorted(glosses, key=lambda row: len(row[0]), reverse=True)
    unresolved = []
    for phrase, meaning, language in ordered:
        pattern = re.compile(r'(?<!\w)' + re.escape(phrase) + r'(?!\w)', re.IGNORECASE)
        text, count = pattern.subn(lambda _match: meaning, text)
        if not count:
            unresolved.append({'phrase': phrase, 'language': language})
    return text, unresolved


def add_provisional_emoji(text):
    """Mark every word; editors must check contextual emoji and punctuation."""
    return WORD.sub(lambda match: match.group() + ('🙏' if match.group().casefold() in
                    {'god', 'lord', 'jesus', 'christ'} else '✨'), text)


def derive(base, glosses, book=None, chapter=None):
    grouped = defaultdict(list)
    stats = {'sourceVerses': 0, 'candidates': 0, 'unmatchedGlossRows': 0,
             'versesWithUnmatchedGloss': 0, 'versesWithForeignScript': 0}
    for row in base:
        if book and row['bookCode'] != book:
            continue
        if chapter and row['chapter'] != chapter:
            continue
        stats['sourceVerses'] += 1
        key = f"{row['bookCode']}:{row['chapter']}:{row['verse']}"
        if key not in glosses:
            continue
        text, unresolved = replace_glosses(row['versions']['mix'], glosses[key])
        foreign_script = bool(re.search(r'[\u0590-\u05ff\u0600-\u06ff]', text))
        candidate = {'number': row['verse'], 'text': add_provisional_emoji(text)}
        if unresolved:
            candidate['unmatchedGlosses'] = unresolved
        if foreign_script:
            candidate['foreignScriptRemains'] = True
        grouped[(row['bookCode'], row['chapter'])].append(candidate)
        stats['candidates'] += 1
        stats['unmatchedGlossRows'] += len(unresolved)
        stats['versesWithUnmatchedGloss'] += bool(unresolved)
        stats['versesWithForeignScript'] += foreign_script
    return grouped, stats


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--book', help='Three-character reader book code')
    parser.add_argument('--chapter', type=int)
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args()
    if args.chapter and not args.book:
        parser.error('--chapter requires --book')
    base = json.loads((ROOT / 'data/base/adigunbible_mix.json').read_text(encoding='utf-8'))
    glosses = json.loads((ROOT / 'data/base/adigunbible_glosses.json').read_text(encoding='utf-8'))
    grouped, stats = derive(base, glosses, args.book.upper() if args.book else None, args.chapter)
    print(json.dumps({'chapters': len(grouped), **stats}))
    if args.dry_run:
        return
    for (book, chapter), verses in grouped.items():
        source = [row['versions']['mix'] for row in base
                  if row['bookCode'] == book and row['chapter'] == chapter]
        digest = hashlib.sha256(json.dumps(source, ensure_ascii=False,
                      separators=(',', ':')).encode('utf-8')).hexdigest()
        document = {'schemaVersion': 1, 'book': book, 'chapter': chapter,
                    'mode': 'genz', 'source': 'owned AdigunBible mix and contextual glosses',
                    'sourceMixSha256': digest, 'reviewStatus': 'pending',
                    'emojiMethod': 'automatic-pending-review',
                    'reviewIssues': ['Check Scripture meaning against bible.zip, single-language voice, '
                                     'unmatched glosses, and every emoji before approval.'],
                    'verses': verses}
        path = ROOT / 'data/standalone-candidates/genz' / book / f'{chapter}.json'
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(document, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
