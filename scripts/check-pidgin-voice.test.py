import json
import runpy
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
module = runpy.run_path(str(ROOT / 'scripts/check-pidgin-voice.py'))


class PidginVoiceAuditTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        glosses = json.loads((ROOT / 'data/base/adigunbible_glosses.json').read_text(encoding='utf-8'))
        cls.pairs = module['load_pairs'](glosses)
        cls.train, cls.test = module['split_pairs'](cls.pairs)
        cls.weights = module['train_model'](cls.train)

    def test_phrase_holdout_excludes_training_phrases_and_separates_languages(self):
        training_phrases = {pidgin.casefold() for pidgin, _ in self.train}
        self.assertFalse(training_phrases & {pidgin.casefold() for pidgin, _ in self.test})
        metrics = module['evaluate'](self.test, self.weights)
        self.assertGreater(metrics['pidginRecall'], 0.94)
        self.assertGreater(metrics['englishRecall'], 0.94)
        self.assertGreater(module['score_text'](
            'She come born Abel, Cain brother. Abel dey watch sheep.', self.weights), 0)
        self.assertLess(module['score_text'](
            'She gave birth to Abel, the brother of Cain. Abel watched sheep.', self.weights), 0)

    def test_genesis_four_plain_english_is_flagged_without_approving_other_rows(self):
        total, flags = module['audit_drafts'](ROOT / 'data/standalone-drafts/pidgin',
                                              self.weights, 'GEN', 4)
        references = {row['verse'] for row in flags}
        self.assertEqual(total, 26)
        self.assertIn(3, references)
        self.assertNotIn(2, references)
        self.assertTrue(all(len(row['draftSha256']) == 64 for row in flags))

    def test_saved_review_queue_tracks_current_draft_hashes(self):
        report = json.loads((ROOT / 'data/standalone-voice-audits/pidgin.json').read_text(encoding='utf-8'))
        total, flags = module['audit_drafts'](ROOT / 'data/standalone-drafts/pidgin', self.weights)
        self.assertEqual(report['reviewStatus'], 'voice-triage-only')
        self.assertEqual(report['draftVerses'], total)
        self.assertEqual(report['englishLikeFlags'], flags)
        self.assertEqual(report['glossesSha256'], module['gloss_source_sha256'](
            (ROOT / 'data/base/adigunbible_glosses.json').read_bytes()))

    def test_gloss_hash_is_checkout_newline_independent(self):
        self.assertEqual(module['gloss_source_sha256'](b'{"a":1}\n'),
                         module['gloss_source_sha256'](b'{"a":1}\r\n'))


if __name__ == '__main__':
    unittest.main()
