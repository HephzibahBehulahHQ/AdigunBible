import importlib.util
import hashlib
import json
import unittest
from collections import defaultdict
from pathlib import Path

spec = importlib.util.spec_from_file_location('derive_genz', Path(__file__).with_name('derive-genz-from-mix.py'))
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class DeriveGenZTests(unittest.TestCase):
    def test_replaces_longest_contextual_phrase_after_stripping_emoji(self):
        text, unresolved = module.replace_glosses(
            'For✨ di✨ beginning✨, אֱלֹהִים🙏 spoke✨.',
            [['For di beginning', 'At the start', 'pcm'], ['di', 'the', 'pcm'],
             ['אֱלֹהִים', 'God', 'he']])
        self.assertEqual(text, 'At the start, God spoke.')
        self.assertEqual(unresolved, [{'phrase': 'di', 'language': 'pcm'}])

    def test_only_glossed_verses_become_pending_candidates(self):
        base = [{'bookCode': 'GEN', 'chapter': 1, 'verse': number,
                 'versions': {'mix': 'God🙏 said✨ luz✨.'}} for number in (1, 2)]
        grouped, stats = module.derive(base, {'GEN:1:1': [['luz', 'light', 'es']]})
        self.assertEqual(stats['sourceVerses'], 2)
        self.assertEqual(stats['candidates'], 1)
        self.assertEqual(grouped[('GEN', 1)][0]['text'], 'God🙏 said✨ light✨.')

    def test_foreign_script_and_unmatched_gloss_are_flagged(self):
        base = [{'bookCode': 'GEN', 'chapter': 1, 'verse': 1,
                 'versions': {'mix': 'God🙏 said✨ שלום✨.'}}]
        grouped, stats = module.derive(base, {'GEN:1:1': [['missing', 'peace', 'he']]})
        verse = grouped[('GEN', 1)][0]
        self.assertTrue(verse['foreignScriptRemains'])
        self.assertEqual(verse['unmatchedGlosses'][0]['phrase'], 'missing')
        self.assertEqual(stats['versesWithUnmatchedGloss'], 1)

    def test_candidate_files_are_pending_and_tied_to_current_mix(self):
        root = Path(__file__).resolve().parents[1]
        base = json.loads((root / 'data/base/adigunbible_mix.json').read_text(encoding='utf-8'))
        chapters = defaultdict(list)
        for row in base:
            chapters[(row['bookCode'], row['chapter'])].append(row['versions']['mix'])
        files = list((root / 'data/standalone-candidates/genz').glob('*/*.json'))
        self.assertEqual(len(files), 168)
        for path in files:
            doc = json.loads(path.read_text(encoding='utf-8'))
            self.assertEqual(doc['reviewStatus'], 'pending')
            self.assertEqual(doc['mode'], 'genz')
            source = chapters[(doc['book'], doc['chapter'])]
            digest = hashlib.sha256(json.dumps(source, ensure_ascii=False,
                        separators=(',', ':')).encode('utf-8')).hexdigest()
            self.assertEqual(doc['sourceMixSha256'], digest, str(path))
            self.assertEqual([row['number'] for row in doc['verses']],
                             list(range(1, len(source) + 1)), str(path))
            for row in doc['verses']:
                self.assertTrue(row['text'].strip(), str(path))
                for word in module.WORD.finditer(row['text']):
                    self.assertTrue(row['text'][word.end():].startswith(module.PALETTE),
                                    f'{path}:{row["number"]} {word.group()}')


if __name__ == '__main__':
    unittest.main()
