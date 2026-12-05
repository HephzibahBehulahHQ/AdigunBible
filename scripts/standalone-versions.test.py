"""Meaningful source and model-output guards for standalone draft generation."""

import io
import json
import runpy
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

module = runpy.run_path('scripts/standalone-versions.py')
merger = runpy.run_path('merge_bible_versions.py')


class StandaloneVersionTests(unittest.TestCase):
    def test_local_source_matches_every_reader_reference(self):
        source = module['load_source']()
        self.assertEqual(len(source), 1189)
        self.assertEqual(sum(map(len, source.values())), 31102)
        self.assertEqual(source[('GEN', 1)][1], 'In the beginning God created the heaven and the earth.')
        self.assertEqual(len(source[('SNG', 8)]), 14)
        targets = module['select_targets'](source)
        self.assertEqual((targets[0], targets[-1]), (('GEN', 1), ('REV', 22)))
        self.assertEqual(targets[50], ('EXO', 1))

    def test_model_output_rejects_missing_emoji_and_changed_number(self):
        original = {1: 'In the beginning God created the heaven and the earth.'}
        valid = [{'number': 1, 'text': 'Na✨ God🙏 make✨ heaven🌍 and✨ earth🌍.'}]
        self.assertEqual(module['validate_rows'](valid, [1], original, 'pidgin'), valid)
        with self.assertRaisesRegex(ValueError, 'emoji'):
            module['validate_rows']([{'number': 1, 'text': 'Na God make heaven.'}], [1], original, 'pidgin')
        with self.assertRaisesRegex(ValueError, 'verse numbers'):
            module['validate_rows']([{'number': 2, 'text': valid[0]['text']}], [1], original, 'pidgin')
        copied = [{'number': 1, 'text': module['emojify_draft'](original[1])}]
        with self.assertRaisesRegex(ValueError, 'Source text copied'):
            module['validate_rows'](copied, [1], original, 'pidgin')
        near_copy = [{'number': 1, 'text': module['emojify_draft']('In the beginning God created heaven and the earth.')}]
        with self.assertRaisesRegex(ValueError, 'too closely copied'):
            module['validate_rows'](near_copy, [1], original, 'pidgin')
        foreign = [{'number': 1, 'text': 'Na✨ שלום🙏 make✨ earth🌍.'}]
        with self.assertRaisesRegex(ValueError, 'foreign script'):
            module['validate_rows'](foreign, [1], original, 'pidgin')
        pidgin_in_genz = [{'number': 1, 'text': 'Na✨ so✨ God🙏 make✨ earth🌍.'}]
        with self.assertRaisesRegex(ValueError, 'Pidgin wording'):
            module['validate_rows'](pidgin_in_genz, [1], original, 'genz')

    def test_repeated_day_marker_keeps_morning_and_day_number(self):
        source = module['load_source']()[('GEN', 1)]
        text = module['pidgin_day_marker'](source[13])
        self.assertIn('morning✨', text)
        self.assertIn('third✨ day✨', text)
        self.assertNotIn('night', text)
        module['validate_rows']([{'number': 13, 'text': text}], [13], source, 'pidgin')

    def test_invalid_pending_rows_are_repaired_only_when_requested(self):
        source = module['load_source']()[('GEN', 1)]
        rows = [{'number': 1, 'text': 'Na✨ God🙏 make✨ heaven🌍 and✨ earth🌍.'},
                {'number': 2, 'text': module['emojify_draft'](source[2])}]
        with self.assertRaisesRegex(ValueError, 'Source text copied'):
            module['retain_valid_drafts'](rows, source, 'pidgin')
        kept, rejected = module['retain_valid_drafts'](rows, source, 'pidgin', True)
        self.assertEqual(kept, rows[:1])
        self.assertEqual([number for number, _ in rejected], [2])

    def test_cloudflare_response_is_parsed_without_a_live_request(self):
        rows = [{'number': 1, 'text': 'God🙏 made✨ earth🌍.'}]
        payload = {'success': True, 'result': {'response': json.dumps({'verses': rows})}}
        with patch('urllib.request.urlopen', return_value=io.BytesIO(json.dumps(payload).encode('utf-8'))):
            self.assertEqual(module['run_cloudflare']('account', 'token', 'model', 'prompt', rows), rows)

    def test_local_response_is_parsed_and_remote_url_is_rejected(self):
        payload = {'choices': [{'message': {'content': 'Na God make earth.'}}]}
        def respond(request, timeout):
            self.assertIn(b'Previous source verse for context only', request.data)
            self.assertIn(b'Editorial correction to preserve meaning', request.data)
            return io.BytesIO(json.dumps(payload).encode('utf-8'))
        with patch('urllib.request.urlopen', side_effect=respond):
            row = module['run_local']('http://127.0.0.1:8080/v1/chat/completions',
                                      'naija-pidgin-4b', 'pidgin', 1, 'God created earth.',
                                      previous='Earlier verse.', revision_hint='Keep God as creator.')
            self.assertEqual(row, {'number': 1, 'text': 'Na✨ God🙏 make✨ earth🌍.'})
        with self.assertRaisesRegex(ValueError, 'loopback'):
            module['run_local']('https://example.com/v1/chat/completions', 'model', 'pidgin', 1, 'text')

    def test_import_ignores_pending_and_rejects_unreviewed_approval(self):
        source = module['load_source']()[('GEN', 1)]
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            path = root / 'pidgin/GEN/1.json'
            path.parent.mkdir(parents=True)
            document = {'book': 'GEN', 'chapter': 1, 'mode': 'pidgin',
                        'sourceSha256': module['source_hash'](source),
                        'reviewStatus': 'pending', 'verses': []}
            path.write_text(json.dumps(document), encoding='utf-8')
            base = {('GEN', 1): {number: {'versions': {'pidgin': None}} for number in source}}
            counts = merger['import_reviewed_standalone'](base, root)
            self.assertEqual(counts['pidgin']['verses'], 0)
            document['reviewStatus'] = 'approved'
            path.write_text(json.dumps(document), encoding='utf-8')
            with self.assertRaisesRegex(ValueError, 'reviewer identity'):
                merger['import_reviewed_standalone'](base, root)
            document['reviewedBy'] = 'test reviewer'
            document['reviewedAt'] = '2026-12-05'
            document['reviewChecks'] = {name: True for name in merger['REVIEW_CHECKS']}
            document['verses'] = [
                {'number': number, 'text': f'Draft✨ {number}💯.'}
                for number in sorted(source)
            ]
            document['reviewIssues'] = ['Verse 4 changes Scripture meaning']
            path.write_text(json.dumps(document), encoding='utf-8')
            with self.assertRaisesRegex(ValueError, 'Unresolved editorial'):
                merger['import_reviewed_standalone'](base, root)
            document['reviewIssues'] = []
            path.write_text(json.dumps(document), encoding='utf-8')
            counts = merger['import_reviewed_standalone'](base, root)
            self.assertEqual(counts['pidgin']['verses'], len(source))
            self.assertEqual(base[('GEN', 1)][1]['versions']['pidgin'], 'Draft✨ 1💯.')


if __name__ == '__main__':
    unittest.main()
