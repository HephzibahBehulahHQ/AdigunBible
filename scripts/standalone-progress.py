"""Report draft progress separately from approved, live reader coverage."""

import json
import runpy
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
generator = runpy.run_path(str(ROOT / 'scripts/standalone-versions.py'))


def summarize(source, live_coverage, drafts_root):
    result = {'sourceVerses': sum(map(len, source.values())), 'modes': {}}
    targets = generator['select_targets'](source)
    for mode in ('pidgin', 'genz'):
        drafted = complete = pending = 0
        invalid = []
        next_incomplete = None
        for book, chapter in targets:
            path = drafts_root / mode / book / f'{chapter}.json'
            originals = source[book, chapter]
            if not path.exists():
                next_incomplete = next_incomplete or f'{book} {chapter}'
                continue
            try:
                document = json.loads(path.read_text(encoding='utf-8'))
                if (document.get('book'), document.get('chapter'), document.get('mode')) != (book, chapter, mode):
                    raise ValueError('wrong chapter or mode')
                if document.get('sourceSha256') != generator['source_hash'](originals):
                    raise ValueError('stale source hash')
                rows = document['verses']
                numbers = [row['number'] for row in rows]
                generator['validate_rows'](rows, numbers, originals, mode)
                if numbers != sorted(numbers) or len(set(numbers)) != len(numbers) or not set(numbers) <= set(originals):
                    raise ValueError('unordered, duplicate, or unknown verse number')
            except (AttributeError, KeyError, TypeError, ValueError) as error:
                invalid.append(f'{book} {chapter}: {error}')
                next_incomplete = next_incomplete or f'{book} {chapter}'
                continue
            drafted += len(rows)
            if set(numbers) == set(originals) and not document.get('failedVerses'):
                complete += 1
                if document.get('reviewStatus') == 'pending':
                    pending += 1
            else:
                next_incomplete = next_incomplete or f'{book} {chapter}'
        result['modes'][mode] = {
            'draftVerses': drafted,
            'completeDraftChapters': complete,
            'completePendingChapters': pending,
            'livePerBookVerses': live_coverage.get(mode, 0),
            'nextIncompleteChapter': next_incomplete,
            'invalidDrafts': invalid,
        }
    return result


def main():
    source = generator['load_source']()
    coverage = json.loads((ROOT / 'data/version-coverage.json').read_text(encoding='utf-8'))
    print(json.dumps(summarize(source, coverage['coverage'], ROOT / 'data/standalone-drafts'),
                     ensure_ascii=False))


if __name__ == '__main__':
    main()
