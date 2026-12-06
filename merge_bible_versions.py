"""Merge licensed verse-per-line sources with the existing AdigunBible reader corpus.

Run ``node scripts/export-reader-corpus.mjs`` first, then
``python merge_bible_versions.py``. Override paths with --base, --german,
--hebrew-ot, --hebrew-nt, and --output. Input archives are eBible VPL ZIPs.
Only chapters with identical numbered verse sets are imported; mismatches are
reported and left null instead of silently shifting Scripture references.
"""

import argparse
import json
import re
import runpy
import zipfile
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOURCE_CODES = {
    'SOL': 'SNG', 'EZE': 'EZK', 'JOE': 'JOL', 'NAH': 'NAM',
    'MAR': 'MRK', 'JOH': 'JHN', 'PHI': 'PHP', 'JAM': 'JAS',
    '1JO': '1JN', '2JO': '2JN', '3JO': '3JN',
}
VERSE_LINE = re.compile(r'^([A-Z0-9]{3}) (\d+):(\d+) (.+)$')
VERSIONS = ('mix', 'yoruba', 'german', 'hebrew', 'pidgin', 'genz')
REVIEW_CHECKS = ('meaning', 'voice', 'emoji', 'completeness', 'rendering')


def read_vpl(path):
    verses = defaultdict(dict)
    with zipfile.ZipFile(path) as archive:
        names = [name for name in archive.namelist() if name.endswith('_vpl.txt')]
        if len(names) != 1:
            raise ValueError(f'{path}: expected one VPL text file, found {len(names)}')
        lines = archive.read(names[0]).decode('utf-8-sig').splitlines()
    for number, line in enumerate(lines, 1):
        if not line.strip() or line.startswith('#'):
            continue
        match = VERSE_LINE.fullmatch(line)
        if not match:
            raise ValueError(f'{path}:{number}: malformed VPL line')
        source_book, chapter, verse, text = match.groups()
        key = (SOURCE_CODES.get(source_book, source_book), int(chapter))
        verse = int(verse)
        if verse in verses[key]:
            raise ValueError(f'{path}:{number}: duplicate {key} verse {verse}')
        verses[key][verse] = text.strip()
    return verses


def import_reviewed_standalone(base_chapters, draft_root, include_pending=False, provisional_counts=None):
    """Import approved chapters, or complete pending chapters for an owner-directed provisional release."""
    if not draft_root.exists():
        return {'pidgin': {'chapters': 0, 'verses': 0},
                'genz': {'chapters': 0, 'verses': 0}}
    helpers = runpy.run_path(str(ROOT / 'scripts/standalone-versions.py'))
    originals = helpers['load_source']()
    counts = {mode: {'chapters': 0, 'verses': 0} for mode in ('pidgin', 'genz')}
    for mode in counts:
        for path in sorted((draft_root / mode).glob('*/*.json')):
            document = json.loads(path.read_text(encoding='utf-8'))
            book, chapter = document.get('book'), document.get('chapter')
            key = (book, chapter)
            if path != draft_root / mode / str(book) / f'{chapter}.json':
                raise ValueError(f'Wrong draft path or reference: {path}')
            if key not in base_chapters or document.get('mode') != mode:
                raise ValueError(f'Unknown or wrong-mode draft: {path}')
            status = document.get('reviewStatus')
            provisional = status == 'pending' and include_pending
            if status != 'approved' and not provisional:
                continue
            if not provisional:
                if document.get('reviewIssues'):
                    raise ValueError(f'Unresolved editorial review issues: {path}')
                if not document.get('reviewedBy') or not document.get('reviewedAt'):
                    raise ValueError(f'Missing reviewer identity/date: {path}')
                checks = document.get('reviewChecks', {})
                if any(checks.get(name) is not True for name in REVIEW_CHECKS):
                    raise ValueError(f'Missing editorial review check: {path}')
            source = originals[key]
            if set(base_chapters[key]) != set(source):
                raise ValueError(f'Incomplete reader chapter: {path}')
            if document.get('sourceSha256') != helpers['source_hash'](source):
                raise ValueError(f'Stale source hash: {path}')
            numbers = sorted(base_chapters[key])
            rows = helpers['validate_rows'](document.get('verses'), numbers, source, mode)
            if provisional and document.get('failedVerses'):
                raise ValueError(f'Incomplete provisional chapter: {path}')
            for row in rows:
                base_chapters[key][row['number']]['versions'][mode] = row['text']
            destination = provisional_counts[mode] if provisional and provisional_counts is not None else counts[mode]
            destination['chapters'] += 1
            destination['verses'] += len(rows)
    return counts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--base', type=Path, default=ROOT / 'data/base/adigunbible_mix.json')
    parser.add_argument('--yoruba', type=Path, default=ROOT / 'data/raw/yor_vpl.zip')
    parser.add_argument('--german', type=Path, default=ROOT / 'data/raw/deu1912_vpl.zip')
    parser.add_argument('--hebrew-ot', type=Path, default=ROOT / 'data/raw/hboWLC_vpl.zip')
    parser.add_argument('--hebrew-nt', type=Path, default=ROOT / 'data/raw/hebsg_vpl.zip')
    parser.add_argument('--output', type=Path, default=ROOT / 'data/adigunbible_master.json')
    parser.add_argument('--standalone-drafts', type=Path, default=ROOT / 'data/standalone-drafts')
    parser.add_argument('--include-pending', action='store_true',
                        help='Owner-directed provisional release of complete pending standalone chapters')
    args = parser.parse_args()
    rows = json.loads(args.base.read_text(encoding='utf-8'))
    base_chapters = defaultdict(dict)
    for row in rows:
        key = (row['bookCode'], row['chapter'])
        verse = row['verse']
        if verse in base_chapters[key]:
            raise ValueError(f'Duplicate base verse {key}:{verse}')
        if not row['versions']['mix'].strip():
            raise ValueError(f'Empty mixed verse {key}:{verse}')
        row['versions'] = {name: row['versions'].get(name) for name in VERSIONS}
        base_chapters[key][verse] = row

    report = {'base_verses': len(rows), 'base_chapters': len(base_chapters),
              'sources': {}, 'coverage': {}, 'mismatched_chapters': {}}
    for version, sources in (
        ('yoruba', [args.yoruba]),
        ('german', [args.german]),
        ('hebrew', [args.hebrew_ot, args.hebrew_nt]),
    ):
        source_chapters = {}
        for path in sources:
            for key, verses in read_vpl(path).items():
                if key in source_chapters:
                    raise ValueError(f'Duplicate source chapter {key}')
                source_chapters[key] = verses
        mismatches = []
        for key, base_verses in base_chapters.items():
            source_verses = source_chapters.get(key)
            if source_verses is None:
                mismatches.append({'bookCode': key[0], 'chapter': key[1], 'reason': 'missing source chapter'})
                continue
            expected, actual = set(base_verses), set(source_verses)
            if expected != actual:
                mismatches.append({'bookCode': key[0], 'chapter': key[1],
                                   'missing_verses': sorted(expected - actual),
                                   'extra_verses': sorted(actual - expected)})
                continue
            for verse, row in base_verses.items():
                row['versions'][version] = source_verses[verse]
        extras = sorted(set(source_chapters) - set(base_chapters))
        report['sources'][version] = {'chapters': len(source_chapters),
                                      'verses': sum(map(len, source_chapters.values())),
                                      'extra_chapters': [{'bookCode': book, 'chapter': chapter}
                                                         for book, chapter in extras]}
        report['mismatched_chapters'][version] = mismatches

    provisional = {mode: {'chapters': 0, 'verses': 0} for mode in ('pidgin', 'genz')}
    report['reviewed_standalone'] = import_reviewed_standalone(
        base_chapters, args.standalone_drafts, args.include_pending, provisional)
    report['provisional_standalone'] = provisional

    report['coverage'] = dict(Counter({version: sum(bool(row['versions'][version]) for row in rows)
                                       for version in VERSIONS}))
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    report_path = args.output.with_name('version-coverage.json')
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

    # One lazy-loaded payload per book. Keep the source mix in the reader bundle;
    # these files contain standalone versions only, keyed by chapter and verse.
    books = defaultdict(lambda: defaultdict(dict))
    for row in rows:
        versions = {name: text for name, text in row['versions'].items() if name != 'mix' and text}
        if versions:
            books[row['bookCode']][str(row['chapter'])][str(row['verse'])] = versions
    book_dir = args.output.parent / 'books'
    book_dir.mkdir(parents=True, exist_ok=True)
    for book, chapters in books.items():
        (book_dir / f'{book}.json').write_text(
            json.dumps(chapters, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(json.dumps({'coverage': report['coverage'],
                      'mismatched_chapters': {name: len(items) for name, items in report['mismatched_chapters'].items()},
                      'output': str(args.output)}, ensure_ascii=False))


if __name__ == '__main__':
    main()
