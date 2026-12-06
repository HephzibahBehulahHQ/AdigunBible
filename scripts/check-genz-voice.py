"""Flag formal-sounding original Gen Z drafts using a separate owned style edition.

The Adigun-AiBible edition is used only to learn style differences from the
local KJV source. This script stores no wording from that edition and never
approves, imports, or rewrites a verse.
"""

import argparse
import hashlib
import json
import runpy
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VOICE = runpy.run_path(str(ROOT / 'scripts/check-pidgin-voice.py'))
GENERATOR = runpy.run_path(str(ROOT / 'scripts/standalone-versions.py'))
DRAFTS = ROOT / 'data/standalone-drafts/genz'
OUTPUT = ROOT / 'data/standalone-voice-audits/genz.json'


def reference_pairs():
    source = GENERATOR['load_source']()
    edition_cache = {}
    records = []
    fingerprint = hashlib.sha256()
    for (book, chapter), verses in source.items():
        if book not in edition_cache:
            path = ROOT / 'data/ai-edition' / f'{book}.json'
            edition_cache[book] = json.loads(path.read_text(encoding='utf-8')) if path.exists() else {}
        edition = edition_cache[book].get(str(chapter), {})
        for number, original in verses.items():
            styled = edition.get(str(number))
            if not isinstance(styled, str) or len(styled.split()) < 6 or len(original.split()) < 6:
                continue
            reference = f'{book}:{chapter}:{number}'
            fingerprint.update(json.dumps([reference, styled, original], ensure_ascii=False,
                                          separators=(',', ':')).encode('utf-8'))
            fingerprint.update(b'\n')
            records.append((reference, styled, original))
    return records, fingerprint.hexdigest()


def split_references(records):
    train, test = [], []
    for reference, styled, original in records:
        book = reference.split(':', 1)[0]
        if hashlib.sha256(reference.encode('utf-8')).digest()[0] >= 60:
            continue
        pair = (styled, original)
        (test if hashlib.sha256(book.encode('utf-8')).digest()[0] < 51
         else train).append((book, pair))
    return train, test


def held_out_metrics(test, weights):
    pairs = [pair for _, pair in test]
    if not pairs:
        raise ValueError('No held-out style references')
    score = VOICE['score_text']
    return {
        'genzStyleRecall': round(sum((score(styled, weights) or 0) > 0
                                      for styled, _ in pairs) / len(pairs), 4),
        'formalSourceRecall': round(sum((score(original, weights) or 0) < 0
                                         for _, original in pairs) / len(pairs), 4),
    }


def audit_drafts(weights):
    total, flags = 0, []
    for path in sorted(DRAFTS.glob('*/*.json')):
        draft = json.loads(path.read_text(encoding='utf-8'))
        if draft.get('mode') != 'genz':
            raise ValueError(f'Non-Gen-Z draft in Gen-Z folder: {path}')
        for row in draft['verses']:
            total += 1
            score = VOICE['score_text'](row['text'], weights)
            if score is None or score <= 0:
                flags.append({'book': draft['book'], 'chapter': draft['chapter'],
                              'verse': row['number'],
                              'score': round(score, 4) if score is not None else None,
                              'draftSha256': hashlib.sha256(row['text'].encode('utf-8')).hexdigest()})
    return total, flags


def report():
    records, fingerprint = reference_pairs()
    train, test = split_references(records)
    weights = VOICE['train_model']([pair for _, pair in train])
    metrics = held_out_metrics(test, weights)
    total, flags = audit_drafts(weights)
    return {
        'schemaVersion': 1,
        'reviewStatus': 'voice-triage-only',
        'model': 'owned-ai-style-versus-kjv-naive-bayes-v1',
        'referenceFingerprintSha256': fingerprint,
        'referencePairs': len(records),
        'trainingPairs': len(train),
        'holdoutPairs': len(test),
        'holdoutBooks': sorted({book for book, _ in test}),
        'holdoutMetrics': metrics,
        'threshold': 0,
        'draftVerses': total,
        'formalLikeFlags': flags,
        'note': 'The separate AI Bible supplies style examples only. A positive score never approves original wording, meaning, or emoji choices.',
    }


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args(argv)
    result = report()
    print(json.dumps({'draftVerses': result['draftVerses'],
                      'formalLike': len(result['formalLikeFlags']),
                      **result['holdoutMetrics'],
                      'firstFlags': [f"{row['book']} {row['chapter']}:{row['verse']}"
                                     for row in result['formalLikeFlags'][:10]]}))
    if not args.dry_run:
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
