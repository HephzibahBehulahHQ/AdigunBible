"""Guards for local AI triage, which must never become editorial approval."""

import io
import json
import runpy
import unittest
from unittest.mock import patch

audit = runpy.run_path('scripts/audit-standalone-drafts.py')


class AuditDraftTests(unittest.TestCase):
    def test_parser_requires_a_boolean_and_issue_list(self):
        self.assertEqual(audit['parse_audit']('{"faithful":false,"issues":["Changed speaker"]}'),
                         {'modelClaimsFaithful': False, 'flagged': True,
                          'issues': ['Changed speaker']})
        self.assertTrue(audit['parse_audit']('{"faithful":true,"issues":["Possible omission"]}')['flagged'])
        with self.assertRaisesRegex(ValueError, 'Malformed'):
            audit['parse_audit']('{"faithful":"yes","issues":[]}')

    def test_local_audit_strips_emojis_and_rejects_remote_endpoint(self):
        payload = {'choices': [{'message': {'content': '{"faithful":false,"issues":["Missing promise"]}'}}]}
        def respond(request, timeout):
            body = json.loads(request.data)
            self.assertIn('God made earth.', body['messages'][1]['content'])
            self.assertNotIn('🙏', body['messages'][1]['content'])
            return io.BytesIO(json.dumps(payload).encode('utf-8'))
        with patch('urllib.request.urlopen', side_effect=respond):
            result = audit['audit_verse']('http://127.0.0.1:8080/v1/chat/completions',
                                          'qwen3-14b', 'God created heaven and earth.',
                                          'God🙏 made✨ earth🌍.')
        self.assertEqual(result['modelClaimsFaithful'], False)
        with self.assertRaisesRegex(ValueError, 'loopback'):
            audit['audit_verse']('https://example.com/v1/chat/completions', 'model', 'source', 'draft')

    def test_changed_draft_invalidates_old_ai_result(self):
        rows = [{'number': 1, 'text': 'New✨ verse✨.'}]
        old = [{'number': 1, 'draftSha256': audit['verse_hash']('Old✨ verse✨.')},
               {'number': 2, 'draftSha256': audit['verse_hash']('Removed✨ verse✨.')}]
        self.assertEqual(audit['fresh_results'](old, rows), {})
        fresh = [{'number': 1, 'draftSha256': audit['verse_hash'](rows[0]['text']),
                  'auditPromptVersion': audit['AUDIT_PROMPT_VERSION']}]
        self.assertEqual(audit['fresh_results'](fresh, rows), {1: fresh[0]})


if __name__ == '__main__':
    unittest.main()
