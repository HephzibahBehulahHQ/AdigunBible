"""The progress report must not confuse drafts with live Scripture."""

import json
import runpy
import tempfile
import unittest
from pathlib import Path

progress = runpy.run_path('scripts/standalone-progress.py')
generator = progress['generator']


class StandaloneProgressTests(unittest.TestCase):
    def test_complete_pending_and_partial_drafts_never_count_as_live(self):
        source = {('GEN', 1): {1: 'God created the heavens.', 2: 'God made the earth.'},
                  ('GEN', 2): {1: 'Noah walked with God.'}}
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            for mode, numbers in [('pidgin', [1, 2]), ('genz', [1])]:
                path = root / mode / 'GEN/1.json'
                path.parent.mkdir(parents=True, exist_ok=True)
                document = {'book': 'GEN', 'chapter': 1, 'mode': mode,
                            'sourceSha256': generator['source_hash'](source['GEN', 1]),
                            'reviewStatus': 'pending',
                            'verses': [{'number': number, 'text': generator['emojify_draft'](
                                ('Na God make sky.' if number == 1 else 'Na God make land.')
                                if mode == 'pidgin' else 'At first, God brought sky into being.')}
                                       for number in numbers]}
                path.write_text(json.dumps(document), encoding='utf-8')
            report = progress['summarize'](source, {'pidgin': 0, 'genz': 0}, root)
            self.assertEqual(report['modes']['pidgin']['completePendingChapters'], 1)
            self.assertEqual(report['modes']['pidgin']['nextIncompleteChapter'], 'GEN 2')
            self.assertEqual(report['modes']['genz']['completeDraftChapters'], 0)
            self.assertEqual(report['modes']['genz']['nextIncompleteChapter'], 'GEN 1')
            self.assertEqual(report['modes']['pidgin']['livePerBookVerses'], 0)
            path = root / 'pidgin/GEN/1.json'
            document = json.loads(path.read_text(encoding='utf-8'))
            document['sourceSha256'] = 'stale'
            path.write_text(json.dumps(document), encoding='utf-8')
            report = progress['summarize'](source, {'pidgin': 0}, root)
            self.assertEqual(report['modes']['pidgin']['draftVerses'], 0)
            self.assertTrue(report['modes']['pidgin']['invalidDrafts'])


if __name__ == '__main__':
    unittest.main()
