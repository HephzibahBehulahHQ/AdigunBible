"""Meaningful source and model-output guards for standalone draft generation."""

import io
import json
import runpy
import tempfile
import unittest
from contextlib import redirect_stdout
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
        broken_json = [{'number': 1, 'text': module['emojify_draft']('Na God make sky Nah}, {')}]
        with self.assertRaisesRegex(ValueError, 'JSON fragment'):
            module['validate_rows'](broken_json, [1], original, 'pidgin')

    def test_repetitive_model_output_is_rejected(self):
        original = {14: 'I shall be a fugitive and a vagabond in the earth.'}
        loop = [{'number': 14, 'text': module['emojify_draft']('I don chop, ' * 12)}]
        with self.assertRaisesRegex(ValueError, 'Repetitive output loop'):
            module['validate_rows'](loop, [14], original, 'pidgin')

    def test_local_pidgin_trial_rejects_source_like_syntax(self):
        original = {1: 'Build an incense altar from acacia wood.'}
        source_like = (
            'And you go make altar to burn incense on.',
            'One cubit go be the length of am.',
            'Cover the top of am round about.',
            'Two golden rings go you make to am.',
            'Thou shalt build am.',
        )
        for draft in source_like:
            with self.subTest(draft=draft), self.assertRaisesRegex(ValueError, 'Source-like syntax'):
                module['validate_rows']([{'number': 1, 'text': module['emojify_draft'](draft)}],
                                        [1], original, 'pidgin')
        natural = [{'number': 1, 'text': module['emojify_draft']('Make dem use acacia wood build altar for incense.')}]
        self.assertEqual(module['validate_rows'](natural, [1], original, 'pidgin'), natural)
        natural_position = [{'number': 1, 'text': module['emojify_draft']('Make dem put the cover for top of am.')}]
        self.assertEqual(module['validate_rows'](natural_position, [1], original, 'pidgin'), natural_position)

    def test_provisional_emojis_follow_core_scripture_context(self):
        text = module['emojify_draft']('The LORD blessed the family; flood water rose, and fear spread.')
        self.assertIn('LORD🙏 blessed🙏', text)
        self.assertIn('family🫶', text)
        self.assertIn('flood🌍 water🌍', text)
        self.assertIn('fear😭', text)

    def test_local_batch_drafts_multiple_verses_without_approval(self):
        originals = {1: 'God made the sky.', 2: 'Noah entered the ark.'}
        source = {('GEN', 1): originals}
        calls = []

        def fake_batch(_url, _model, _mode, verses):
            calls.append([row['number'] for row in verses])
            return [{'number': 1, 'text': module['emojify_draft']('Na God make sky.')},
                    {'number': 2, 'text': module['emojify_draft']('Noah don carry body enter ark.')}]

        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'data/standalone-drafts/pidgin/GEN/1.json'
            overrides = {'ROOT': Path(directory), 'load_source': lambda: source,
                         'load_mix_sources': lambda _mode: {}, 'run_local_batch': fake_batch}
            with patch.dict(module['main'].__globals__, overrides):
                with redirect_stdout(io.StringIO()):
                    self.assertEqual(module['main'](['--mode', 'pidgin', '--book', 'GEN', '--chapter', '1',
                                                     '--chunk-size', '2', '--max-requests', '1']), 0)
            document = json.loads(path.read_text(encoding='utf-8'))
            self.assertEqual(calls, [[1, 2]])
            self.assertEqual([row['number'] for row in document['verses']], [1, 2])
            self.assertEqual(document['reviewStatus'], 'pending')
            self.assertTrue(all(row['draftMethod'] == 'local-batch-pending-review'
                                for row in document['verses']))

    def test_local_batch_keeps_valid_rows_when_one_is_rejected(self):
        originals = {1: 'God made the sky.', 2: 'Noah entered the ark.'}
        source = {('GEN', 1): originals}

        def fake_batch(_url, _model, _mode, _verses):
            return [{'number': 1, 'text': module['emojify_draft'](originals[1])},
                    {'number': 2, 'text': module['emojify_draft']('Noah don carry body enter ark.')}]

        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'data/standalone-drafts/pidgin/GEN/1.json'
            overrides = {'ROOT': Path(directory), 'load_source': lambda: source,
                         'load_mix_sources': lambda _mode: {}, 'run_local_batch': fake_batch}
            with patch.dict(module['main'].__globals__, overrides):
                with redirect_stdout(io.StringIO()):
                    self.assertEqual(module['main'](['--mode', 'pidgin', '--book', 'GEN', '--chapter', '1',
                                                     '--chunk-size', '2', '--continue-on-error',
                                                     '--max-requests', '1']), 0)
            document = json.loads(path.read_text(encoding='utf-8'))
            self.assertEqual([row['number'] for row in document['verses']], [2])
            self.assertIn('Source text copied', document['failedVerses']['1'])

    def test_repeated_day_marker_keeps_morning_and_day_number(self):
        source = module['load_source']()[('GEN', 1)]
        text = module['pidgin_day_marker'](source[13])
        self.assertIn('morning✨', text)
        self.assertIn('third✨ day✨', text)
        self.assertNotIn('night', text)
        module['validate_rows']([{'number': 13, 'text': text}], [13], source, 'pidgin')

    def test_genealogy_template_preserves_every_parent_child_link(self):
        source = module['load_source']()[('GEN', 4)]
        text = module['pidgin_genealogy_template'](source[18])
        plain = text
        for emoji in module['PALETTE']:
            plain = plain.replace(emoji, '')
        self.assertEqual(plain, 'Enoch na Irad papa; Irad na Mehujael papa; '
                         'Mehujael na Methusael papa; Methusael na Lamech papa.')
        module['validate_rows']([{'number': 18, 'text': text}], [18], source, 'pidgin')
        self.assertIsNone(module['pidgin_genealogy_template'](
            'And unto Enoch was born Irad: and someone else begat Mehujael.'))

    def test_genesis_five_templates_preserve_ages_and_death_claims(self):
        source = module['load_source']()[('GEN', 5)]
        template = module['pidgin_genesis_five_template']
        covered = [number for number, original in source.items() if template(original)]
        self.assertEqual(covered, [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                                   18, 19, 20, 21, 22, 23, 25, 26, 27, 28, 30, 31, 32])
        for number in covered:
            module['validate_rows']([{'number': number, 'text': template(source[number])}],
                                    [number], source, 'pidgin')
        def plain(text):
            for emoji in module['PALETTE']:
                text = text.replace(emoji, '')
            return text
        self.assertIn('105 years before e become Enos papa', plain(template(source[6])))
        self.assertIn('840 years and get sons and daughters', plain(template(source[13])))
        self.assertIn('895 years altogether, den e die', plain(template(source[17])))
        self.assertNotIn('die', plain(template(source[23])))
        self.assertIn('Na 365 years Enoch live', plain(template(source[23])))
        self.assertIn('walk with God for 300 years', plain(template(source[22])))
        self.assertIn('Shem, Ham, and Japheth papa', plain(template(source[32])))
        self.assertIsNone(template('And Seth lived some years, and begat Enos:'))
        self.assertIsNone(module['genesis_five_age']('a thousand'))

    def test_genesis_five_templates_draft_without_model_requests(self):
        full = module['load_source']()[('GEN', 5)]
        source = {('GEN', 5): {number: full[number] for number in (6, 7, 8)}}
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'data/standalone-drafts/pidgin/GEN/5.json'
            overrides = {'ROOT': Path(directory), 'load_source': lambda: source,
                         'run_local': lambda *args: self.fail('model should not be called')}
            with patch.dict(module['main'].__globals__, overrides):
                with redirect_stdout(io.StringIO()):
                    self.assertEqual(module['main']([
                        '--mode', 'pidgin', '--book', 'GEN', '--chapter', '5',
                        '--max-requests', '1']), 0)
            document = json.loads(path.read_text(encoding='utf-8'))
            self.assertEqual([row['number'] for row in document['verses']], [6, 7, 8])
            self.assertEqual({row['draftMethod'] for row in document['verses']},
                             {'genesis-five-template'})

    def test_genesis_eleven_templates_precede_local_batches(self):
        full = module['load_source']()[('GEN', 11)]
        source = {('GEN', 11): {number: full[number] for number in range(11, 15)}}
        self.assertEqual(module['genesis_five_age']('five and thirty'), 35)
        for mode in ('pidgin', 'genz'):
            template = module['pidgin_genesis_five_template' if mode == 'pidgin'
                              else 'genz_genesis_five_template']
            self.assertEqual([number for number, original in full.items() if template(original)],
                             list(range(11, 26)))
            with tempfile.TemporaryDirectory() as directory:
                path = Path(directory) / f'data/standalone-drafts/{mode}/GEN/11.json'
                overrides = {'ROOT': Path(directory), 'load_source': lambda: source,
                             'run_local': lambda *args: self.fail('model should not be called'),
                             'run_local_batch': lambda *args: self.fail('batch model should not be called')}
                with patch.dict(module['main'].__globals__, overrides):
                    with redirect_stdout(io.StringIO()):
                        self.assertEqual(module['main']([
                            '--mode', mode, '--book', 'GEN', '--chapter', '11',
                            '--chunk-size', '4', '--max-requests', '1']), 0)
                document = json.loads(path.read_text(encoding='utf-8'))
                self.assertEqual([row['number'] for row in document['verses']], [11, 12, 13, 14])
                self.assertEqual({row['draftMethod'] for row in document['verses']},
                                 {'genesis-eleven-template'})

    def test_genz_genesis_five_templates_keep_named_children_and_deaths(self):
        source = module['load_source']()[('GEN', 5)]
        template = module['genz_genesis_five_template']
        covered = [number for number, original in source.items() if template(original)]
        self.assertEqual(len(covered), 27)
        for number in covered:
            module['validate_rows']([{'number': number, 'text': template(source[number])}],
                                    [number], source, 'genz')
        self.assertIn('Methuselah', template(source[22]))
        self.assertIn('Shem', template(source[32]))
        self.assertNotIn('died', template(source[23]))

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

    def test_owner_provisional_import_keeps_pending_status_distinct(self):
        source = module['load_source']()[('GEN', 1)]
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            path = root / 'pidgin/GEN/1.json'
            path.parent.mkdir(parents=True)
            document = {'book': 'GEN', 'chapter': 1, 'mode': 'pidgin',
                        'sourceSha256': module['source_hash'](source),
                        'reviewStatus': 'pending', 'reviewIssues': ['Meaning review pending'],
                        'verses': [{'number': number, 'text': f'Draft✨ {number}💯.'}
                                   for number in sorted(source)]}
            path.write_text(json.dumps(document), encoding='utf-8')
            base = {('GEN', 1): {number: {'versions': {'pidgin': None}} for number in source}}
            provisional = {'pidgin': {'chapters': 0, 'verses': 0},
                           'genz': {'chapters': 0, 'verses': 0}}
            counts = merger['import_reviewed_standalone'](base, root, True, provisional)
            self.assertEqual(counts['pidgin']['verses'], 0)
            self.assertEqual(provisional['pidgin']['verses'], len(source))
            self.assertEqual(base[('GEN', 1)][1]['versions']['pidgin'], 'Draft✨ 1💯.')
            self.assertEqual(json.loads(path.read_text(encoding='utf-8'))['reviewStatus'], 'pending')

    def test_batch_continues_after_rejection_and_can_retry_it(self):
        originals = {1: 'In the beginning God created heaven.',
                     2: 'Cain tilled the earth near the mountain.',
                     3: 'Abel looked after the sheep in the field.'}
        source = {('GEN', 1): originals}
        calls = []
        inputs = []
        retry = False

        def fake_local(_url, _model, _mode, number, _original, *_args):
            calls.append(number)
            inputs.append(_original)
            plain = ({1: 'Na God make sky from start.',
                      2: 'Cain dey farm land by mountain.',
                      3: 'Abel dey watch sheep for field.'}[number]
                     if retry or number != 1 else originals[1])
            return {'number': number, 'text': module['emojify_draft'](plain)}

        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'data/standalone-drafts/pidgin/GEN/1.json'
            overrides = {'ROOT': Path(directory), 'load_source': lambda: source,
                         'load_mix_sources': lambda _mode: {('GEN', 1, 1): 'God made the sky at the start.'},
                         'run_local': fake_local}
            argv = ['--mode', 'pidgin', '--book', 'GEN', '--chapter', '1',
                    '--continue-on-error', '--max-requests', '5']
            with patch.dict(module['main'].__globals__, overrides):
                with redirect_stdout(io.StringIO()):
                    self.assertEqual(module['main'](argv), 0)
                document = json.loads(path.read_text(encoding='utf-8'))
                self.assertEqual([row['number'] for row in document['verses']], [2, 3])
                self.assertIn('1', document['failedVerses'])
                self.assertEqual(calls, [1, 1, 1, 2, 3])
                calls.clear()
                with redirect_stdout(io.StringIO()):
                    self.assertEqual(module['main'](argv), 0)
                self.assertEqual(calls, [])
                retry = True
                with redirect_stdout(io.StringIO()):
                    self.assertEqual(module['main'](argv + ['--retry-failed', '--prefer-mix-source']), 0)
                document = json.loads(path.read_text(encoding='utf-8'))
                self.assertEqual([row['number'] for row in document['verses']], [1, 2, 3])
                self.assertEqual(inputs[-1], 'God made the sky at the start.')
                self.assertEqual(document['verses'][0]['draftInput'], 'reader-mix-glossed')
                self.assertNotIn('failedVerses', document)

    def test_mix_source_is_contextual_and_near_copies_are_rejected(self):
        sources = module['load_mix_sources']()
        self.assertGreater(len(sources), 5000)
        self.assertIn('father of Irad', sources[('GEN', 4, 18)])
        self.assertIn('Enosh', sources[('GEN', 4, 26)])
        pidgin_sources = module['load_mix_sources']('pidgin')
        self.assertIn('Cain dey work', pidgin_sources[('GEN', 4, 2)])
        self.assertIn('Cain worked', sources[('GEN', 4, 2)])
        copied = {'number': 18, 'text': module['emojify_draft'](sources[('GEN', 4, 18)])}
        with self.assertRaisesRegex(ValueError, 'Input wording too closely copied'):
            module['reject_copied_mix'](copied, sources[('GEN', 4, 18)])


if __name__ == '__main__':
    unittest.main()
