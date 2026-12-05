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

    def test_model_output_rejects_missing_emoji_and_changed_number(self):
        original = {1: 'In the beginning God created the heaven and the earth.'}
        valid = [{'number': 1, 'text': 'Na✨ God🙏 make✨ heaven🌍 and✨ earth🌍.'}]
        self.assertEqual(module['validate_rows'](valid, [1], original, 'pidgin'), valid)
        with self.assertRaisesRegex(ValueError, 'emoji'):
            module['validate_rows']([{'number': 1, 'text': 'Na God make heaven.'}], [1], original, 'pidgin')
        with self.assertRaisesRegex(ValueError, 'verse numbers'):
            module['validate_rows']([{'number': 2, 'text': valid[0]['text']}], [1], original, 'pidgin')

    def test_cloudflare_response_is_parsed_without_a_live_request(self):
        rows = [{'number': 1, 'text': 'God🙏 made✨ earth🌍.'}]
        payload = {'success': True, 'result': {'response': json.dumps({'verses': rows})}}
        with patch('urllib.request.urlopen', return_value=io.BytesIO(json.dumps(payload).encode('utf-8'))):
            self.assertEqual(module['run_cloudflare']('account', 'token', 'model', 'prompt', rows), rows)

    def test_local_provider_uses_structured_json_without_any_http_request(self):
        rows = [{'number': 1, 'text': 'God🙏 made✨ earth🌍.'}]
        class Local:
            def create_chat_completion(self, **kwargs):
                self.request = kwargs
                return {'choices': [{'message': {'content': json.dumps({'verses': [{'number': 1, 'words': [{'word': 'God', 'emoji': '🙏'}, {'word': 'made', 'emoji': '✨'}, {'word': 'earth', 'emoji': '🌍', 'punctuation': '.'}]}]})}}]}
        local = Local()
        with patch('urllib.request.urlopen', side_effect=AssertionError('Local inference must not use HTTP')):
            self.assertEqual(module['run_local'](local, 'Keep meaning', rows), rows)
        self.assertEqual(local.request['response_format']['schema']['properties']['verses']['minItems'], 1)
        self.assertEqual(local.request['messages'][0]['content'], 'Keep meaning')

    def test_invalid_local_model_and_malformed_output_are_refused(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'wrong.gguf'
            path.write_bytes(b'not a model')
            with self.assertRaises(ValueError):
                module['load_local_model'](path)
        class BadLocal:
            def create_chat_completion(self, **kwargs):
                return {'choices': [{'message': {'content': '{"wrong":true}'}}]}
        with self.assertRaisesRegex(ValueError, 'verse rows'):
            module['run_local'](BadLocal(), 'prompt', [{'number': 1, 'text': 'Source'}])

    def test_source_wording_with_added_emojis_is_still_refused(self):
        with self.assertRaisesRegex(ValueError, 'merely decorated'):
            module['validate_rows']([{'number': 1, 'text': 'God🙏 made✨ earth🌍.'}], [1], {1: 'God made earth.'}, 'genz')

    def test_local_dry_run_needs_no_ai_credentials_or_weights(self):
        with patch.dict('os.environ', {}, clear=True):
            self.assertEqual(module['main'](['--mode', 'genz', '--book', 'GEN', '--chapter', '1', '--provider', 'local', '--dry-run']), 0)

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
            path.write_text(json.dumps(document), encoding='utf-8')
            counts = merger['import_reviewed_standalone'](base, root)
            self.assertEqual(counts['pidgin']['verses'], len(source))
            self.assertEqual(base[('GEN', 1)][1]['versions']['pidgin'], 'Draft✨ 1💯.')


if __name__ == '__main__':
    unittest.main()
