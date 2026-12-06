"""The separate AI edition can prioritize style review without importing text."""

import json
import runpy
import unittest

module = runpy.run_path('scripts/check-genz-voice.py')


class GenzVoiceAuditTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records, cls.fingerprint = module['reference_pairs']()
        cls.train, cls.test = module['split_references'](cls.records)
        cls.weights = module['VOICE']['train_model']([pair for _, pair in cls.train])

    def test_holdout_uses_other_books_and_separates_style_from_formal_source(self):
        self.assertFalse({book for book, _ in self.train} & {book for book, _ in self.test})
        metrics = module['held_out_metrics'](self.test, self.weights)
        self.assertGreater(metrics['genzStyleRecall'], 0.9)
        self.assertGreater(metrics['formalSourceRecall'], 0.9)

    def test_saved_flags_follow_current_draft_text_without_copying_reference(self):
        saved = json.loads(module['OUTPUT'].read_text(encoding='utf-8'))
        total, flags = module['audit_drafts'](self.weights)
        self.assertEqual(saved['referenceFingerprintSha256'], self.fingerprint)
        self.assertEqual(saved['draftVerses'], total)
        self.assertEqual(saved['formalLikeFlags'], flags)
        self.assertEqual(saved['reviewStatus'], 'voice-triage-only')
        self.assertTrue(all(set(flag) == {'book', 'chapter', 'verse', 'score', 'draftSha256'}
                            for flag in flags))


if __name__ == '__main__':
    unittest.main()
