"""Flag English-sounding Pidgin drafts using the reader's own gloss pairs.

This is a review queue, not proof of idiomatic Pidgin or Scripture meaning.
It never changes approved versions or the live reader.
"""

import argparse
import hashlib
import json
import math
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GLOSSES = ROOT / 'data/base/adigunbible_glosses.json'
DRAFTS = ROOT / 'data/standalone-drafts/pidgin'
OUTPUT = ROOT / 'data/standalone-voice-audits/pidgin.json'


def gloss_source_sha256(data):
    """Hash the tracked glossary consistently after Windows or Linux checkout."""
    return hashlib.sha256(data.replace(b'\r\n', b'\n')).hexdigest()
WORD = re.compile(r"[a-z]+(?:['’][a-z]+)?", re.IGNORECASE)
PALETTE = ('❤️', '🙏', '✨', '🔥', '🫶', '🌍', '😭', '👀', '💯', '🕊️')


def plain(text):
    for emoji in PALETTE:
        text = text.replace(emoji, '')
    return text


def features(text):
    words = WORD.findall(plain(text).casefold())
    result = Counter()
    for word in words:
        result['word:' + word] += 2
        if len(word) > 2:
            for offset in range(len(word) - 2):
                result['char:' + word[offset:offset + 3]] += 0.2
    for first, second in zip(words, words[1:]):
        result['pair:' + first + '_' + second] += 1
    return result


def load_pairs(glosses):
    return sorted({(phrase, meaning) for rows in glosses.values()
                   for phrase, meaning, language in rows if language == 'pcm'
                   and len(WORD.findall(phrase)) >= 2 and len(WORD.findall(meaning)) >= 2
                   and phrase.casefold() != meaning.casefold()})


def split_pairs(pairs):
    train, test = [], []
    for pair in pairs:
        digest = hashlib.sha256(pair[0].casefold().encode('utf-8')).digest()
        (test if digest[0] < 51 else train).append(pair)
    return train, test


def train_model(pairs):
    counts = [Counter(), Counter()]
    for pidgin, english in pairs:
        counts[0].update(features(pidgin))
        counts[1].update(features(english))
    vocabulary = {feature for feature in counts[0] | counts[1]
                  if counts[0][feature] + counts[1][feature] >= 3}
    totals = [sum(counts[label][feature] for feature in vocabulary) for label in (0, 1)]
    weights = {}
    for feature in vocabulary:
        weights[feature] = (math.log((counts[0][feature] + 1) / (totals[0] + len(vocabulary)))
                            - math.log((counts[1][feature] + 1) / (totals[1] + len(vocabulary))))
    return weights


def score_text(text, weights):
    found = [(weights[feature], count) for feature, count in features(text).items()
             if feature in weights]
    mass = sum(count for _, count in found)
    return sum(weight * count for weight, count in found) / mass if mass else None


def evaluate(test, weights):
    pidgin_hits = sum((score_text(pidgin, weights) or 0) > 0 for pidgin, _ in test)
    english_hits = sum((score_text(english, weights) or 0) < 0 for _, english in test)
    return {'pidginRecall': round(pidgin_hits / len(test), 4),
            'englishRecall': round(english_hits / len(test), 4)}


def audit_drafts(root, weights, book=None, chapter=None):
    total, flags = 0, []
    for path in sorted(root.glob('*/*.json')):
        draft = json.loads(path.read_text(encoding='utf-8'))
        if book and draft['book'] != book:
            continue
        if chapter and draft['chapter'] != chapter:
            continue
        if draft.get('mode') != 'pidgin':
            raise ValueError(f'Non-Pidgin draft in Pidgin folder: {path}')
        for row in draft['verses']:
            total += 1
            score = score_text(row['text'], weights)
            if score is None or score <= 0:
                flags.append({'book': draft['book'], 'chapter': draft['chapter'],
                              'verse': row['number'], 'score': round(score, 4) if score is not None else None,
                              'draftSha256': hashlib.sha256(row['text'].encode('utf-8')).hexdigest()})
    return total, flags


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--book', help='Three-character reader book code')
    parser.add_argument('--chapter', type=int)
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args(argv)
    if args.chapter and not args.book:
        parser.error('--chapter requires --book')
    gloss_bytes = GLOSSES.read_bytes()
    pairs = load_pairs(json.loads(gloss_bytes))
    train, test = split_pairs(pairs)
    weights = train_model(train)
    metrics = evaluate(test, weights)
    total, flags = audit_drafts(DRAFTS, weights, args.book.upper() if args.book else None, args.chapter)
    report = {'schemaVersion': 1, 'reviewStatus': 'voice-triage-only',
              'model': 'paired-gloss-naive-bayes-v1',
              'glossesSha256': gloss_source_sha256(gloss_bytes),
              'trainingPairs': len(train), 'holdoutPairs': len(test),
              'holdoutMetrics': metrics, 'threshold': 0,
              'draftVerses': total, 'englishLikeFlags': flags,
              'note': 'Flags prioritize human voice review; a positive score never approves a verse.'}
    print(json.dumps({'draftVerses': total, 'englishLike': len(flags), **metrics,
                      'firstFlags': [f"{row['book']} {row['chapter']}:{row['verse']}" for row in flags[:10]]}))
    if not args.dry_run:
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
