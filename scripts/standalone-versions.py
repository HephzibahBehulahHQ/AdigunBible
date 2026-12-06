"""Generate resumable, unreviewed Pidgin or AdigunBible Gen Z chapter drafts.

Uses the owner's local KJV reference in bible.zip. Drafts are never imported into
the reader by this command; meaning and voice review must approve them first.
The default provider is a local, open-source, OpenAI-compatible model server.
Cloudflare remains optional; its credentials are never written to disk.
"""

import argparse
import hashlib
import json
import os
import re
import runpy
import sys
import urllib.error
import urllib.parse
import urllib.request
import zipfile
from collections import Counter, defaultdict
from difflib import SequenceMatcher
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast'
LOCAL_MODELS = {'pidgin': 'naija-pidgin-4b', 'genz': 'qwen3-8b'}
LOCAL_URL = 'http://127.0.0.1:8080/v1/chat/completions'
MODES = ('pidgin', 'genz')
CANONICAL_BOOKS = (
    'GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH '
    'EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO '
    'OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM '
    '1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS '
    '1PE 2PE 1JN 2JN 3JN JUD REV'
).split()
CANONICAL_INDEX = {book: index for index, book in enumerate(CANONICAL_BOOKS)}
PALETTE = ('❤️', '🙏', '✨', '🔥', '🫶', '🌍', '😭', '👀', '💯', '🕊️')
WORD = re.compile(r"[^\W_]+(?:['’\-][^\W_]+)*", re.UNICODE)
ARCHAIC_SOURCE_SYNTAX = re.compile(
    r'\b(?:thou|thee|thine|shalt|hath|doth|thereof|wherewith|foursquare)\b|\bround about\b',
    re.IGNORECASE,
)
PIDGIN_SOURCE_SYNTAX = re.compile(
    r'^And you go\b|\bgo you\b|'
    r'\b(?:length|breadth|height|horns|top|sides|corners|crown) of am\b',
    re.IGNORECASE,
)
LINE = re.compile(r'^(.+?) (\d+):(\d+) --> (.+)$')
ENTRY = re.compile(r'^bible/(.+)/Chapter (\d+)\.txt$')
DAY_MARKER = re.compile(r'^And the evening and the morning were the (first|second|third|fourth|fifth|sixth) day\.$')


def load_source(base_path=ROOT / 'data/base/adigunbible_mix.json', zip_path=ROOT / 'bible.zip'):
    base = json.loads(base_path.read_text(encoding='utf-8'))
    names = {row['book'].casefold(): row['bookCode'] for row in base}
    expected = defaultdict(dict)
    for row in base:
        key = (row['bookCode'], row['chapter'])
        if row['verse'] in expected[key]:
            raise ValueError(f'Duplicate reader reference {key}:{row["verse"]}')
        expected[key][row['verse']] = row['versions']['mix']
    source = defaultdict(dict)
    with zipfile.ZipFile(zip_path) as archive:
        for path in archive.namelist():
            match = ENTRY.fullmatch(path)
            if not match:
                continue
            book_name, chapter = match.group(1), int(match.group(2))
            book = names.get(book_name.casefold())
            if book is None:
                raise ValueError(f'Unexpected source book {book_name}')
            key = (book, chapter)
            for line_number, line in enumerate(archive.read(path).decode('utf-8-sig').splitlines(), 1):
                if not line.strip():
                    continue
                verse_match = LINE.fullmatch(line.strip())
                if not verse_match:
                    raise ValueError(f'Malformed source line {path}:{line_number}')
                number = int(verse_match.group(3))
                if int(verse_match.group(2)) != chapter or number in source[key]:
                    raise ValueError(f'Duplicate or misplaced source verse {path}:{line_number}')
                source[key][number] = verse_match.group(4).strip()
    if set(expected) != set(source):
        raise ValueError(f'Chapter sets differ: reader {len(expected)}, source {len(source)}')
    for key, verses in expected.items():
        if set(verses) != set(source[key]):
            raise ValueError(f'Verse numbers differ at {key}')
    if len(base) != 31102 or len(source) != 1189:
        raise ValueError(f'Unexpected corpus size: {len(base)} verses, {len(source)} chapters')
    if {book for book, _ in source} != set(CANONICAL_BOOKS):
        raise ValueError('Source books differ from the 66-book canonical order')
    return {key: source[key] for key in expected}


def load_mix_sources(mode='genz', base_path=ROOT / 'data/base/adigunbible_mix.json',
                     gloss_path=ROOT / 'data/base/adigunbible_glosses.json'):
    """Keep owned Pidgin switches for Pidgin drafts; resolve other languages."""
    replace = runpy.run_path(str(ROOT / 'scripts/derive-genz-from-mix.py'))['replace_glosses']
    base = json.loads(base_path.read_text(encoding='utf-8'))
    glosses = json.loads(gloss_path.read_text(encoding='utf-8'))
    sources = {}
    for row in base:
        key = f"{row['bookCode']}:{row['chapter']}:{row['verse']}"
        if key not in glosses:
            continue
        replacements = [entry for entry in glosses[key]
                        if mode != 'pidgin' or entry[2] != 'pcm']
        text, unresolved = replace(row['versions']['mix'], replacements)
        if not unresolved and not re.search(r'[\u0590-\u05ff\u0600-\u06ff]', text):
            sources[(row['bookCode'], row['chapter'], row['verse'])] = text
    return sources


def source_hash(verses):
    canonical = json.dumps(verses, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
    return hashlib.sha256(canonical.encode('utf-8')).hexdigest()


def select_targets(source, book=None, chapter=None):
    return sorted((key for key in source if
                   (not book or key[0] == book) and (not chapter or key[1] == chapter)),
                  key=lambda key: (CANONICAL_INDEX[key[0]], key[1]))


def emojify_draft(text):
    """Apply provisional palette markers; editors must check contextual fit."""
    def marker(word):
        value = word.casefold()
        if value.startswith(('god', 'lord', 'jesus', 'christ', 'olúwa')):
            return '🙏'
        if value.startswith(('bless', 'pray', 'worship', 'altar', 'covenant', 'faith',
                             'sacred', 'promis', 'priest', 'temple')):
            return '🙏'
        if value.startswith(('spirit', 'holy', 'breath', 'dove', 'peace', 'rest')):
            return '🕊️'
        if value.startswith(('earth', 'heaven', 'sky', 'water', 'land', 'sea', 'river',
                             'mountain', 'country', 'city', 'world', 'garden', 'plain',
                             'field', 'ground', 'ark', 'flood', 'livestock')):
            return '🌍'
        if value.startswith(('light', 'fire', 'sun', 'star', 'burn', 'flame', 'heat')):
            return '🔥'
        if value.startswith(('dark', 'see', 'look', 'eye', 'watch', 'behold', 'notice',
                             'glance', 'sight')):
            return '👀'
        if value.startswith(('love', 'heart', 'friend', 'kindness')):
            return '❤️'
        if value.startswith(('family', 'father', 'mother', 'brother', 'sister', 'wife',
                             'husband', 'child', 'daughter', 'parent', 'papa', 'pikin')):
            return '🫶'
        if value in ('son', 'sons', 'born', 'birth', 'kin'):
            return '🫶'
        if value.startswith(('death', 'die', 'weep', 'cry', 'sorrow', 'kill', 'murder',
                             'curse', 'plague', 'famine', 'wicked', 'evil', 'blood',
                             'fear', 'dread', 'trouble', 'fight', 'strife', 'destroy',
                             'attack', 'battle', 'captive', 'slaughter', 'wound')):
            return '😭'
        if value in ('sin', 'sins', 'sinned', 'sinner', 'sinners', 'war', 'wars'):
            return '😭'
        if value.startswith(('great', 'mighty', 'strong', 'plenty', 'forever',
                             'every', 'whole', 'sure', 'truth', 'power', 'abundant')):
            return '💯'
        return '✨'

    return WORD.sub(lambda match: match.group() if text[match.end():].startswith(PALETTE)
                    else match.group() + marker(match.group()), text)


def pidgin_day_marker(original):
    match = DAY_MARKER.fullmatch(original)
    return emojify_draft(f'Evening come, morning follow; na di {match.group(1)} day.') if match else None


def pidgin_genealogy_template(original):
    """Preserve a complete, unambiguous father-to-child chain in Pidgin."""
    if not original.endswith('.'):
        return None
    segments = re.split(r':\s*and\s+', original[:-1], flags=re.IGNORECASE)
    if len(segments) < 2:
        return None
    first = re.fullmatch(r'And unto ([A-Za-z][A-Za-z\'-]*) was born ([A-Za-z][A-Za-z\'-]*)', segments[0])
    if not first:
        return None
    pairs = [(first.group(1), first.group(2))]
    for segment in segments[1:]:
        match = re.fullmatch(r'([A-Za-z][A-Za-z\'-]*) begat ([A-Za-z][A-Za-z\'-]*)', segment)
        if not match or match.group(1) != pairs[-1][1]:
            return None
        pairs.append((match.group(1), match.group(2)))
    return emojify_draft('; '.join(f'{parent} na {child} papa' for parent, child in pairs) + '.')


def genesis_five_age(phrase):
    """Read the limited English number forms used in Genesis 5 and 11."""
    units = {'a': 1, 'an': 1, 'one': 1, 'two': 2, 'three': 3, 'four': 4,
             'five': 5, 'six': 6, 'seven': 7, 'eight': 8, 'nine': 9,
             'ten': 10, 'eleven': 11, 'twelve': 12, 'thirteen': 13,
             'fourteen': 14, 'fifteen': 15, 'sixteen': 16, 'seventeen': 17,
             'eighteen': 18, 'nineteen': 19}
    tens = {'twenty': 20, 'thirty': 30, 'forty': 40, 'fifty': 50,
            'sixty': 60, 'seventy': 70, 'eighty': 80, 'ninety': 90}
    words = [word for word in phrase.split() if word != 'and']
    if not words:
        return None
    if (len(words) == 2 and words[0] in units and 0 < units[words[0]] < 10
            and words[1] in tens):
        return units[words[0]] + tens[words[1]]
    result = 0
    if 'hundred' in words:
        if words.index('hundred') != 1 or words[0] not in units or units[words[0]] > 9:
            return None
        result = 100 * units[words[0]]
        words = words[2:]
    if words and words[0] in tens:
        result += tens[words.pop(0)]
    if words and words[0] in units and words[0] not in ('a', 'an'):
        result += units[words.pop(0)]
    return result if not words and 0 < result < 1000 else None


def pidgin_genesis_five_template(original):
    """Draft exact repeated Genesis 5 and 11 age/parentage sentence forms."""
    name = r'[A-Z][a-z]+'
    years = r'[a-z ]+'
    born = re.fullmatch(
        rf'And (?P<father>{name}) lived (?P<age>{years}) years,? and (?:he )?begat (?P<child>{name}|a son)[:.]',
        original)
    if born and (age := genesis_five_age(born['age'])) is not None:
        ending = (f"e become {born['child']} papa" if born['child'] != 'a son'
                  else 'e get one son')
        return emojify_draft(f"{born['father']} live {age} years before {ending}.")
    after = re.fullmatch(
        rf'And (?P<father>{name}) lived after he begat (?P<child>{name}) (?P<age>{years}) years, and begat sons and daughters[:.]',
        original)
    if not after:
        after = re.fullmatch(
            rf'And the days of (?P<father>{name}) after he had begotten (?P<child>{name}) were (?P<age>{years}) years: and he begat sons and daughters:',
            original)
    if after and (age := genesis_five_age(after['age'])) is not None:
        return emojify_draft(f"After {after['father']} become {after['child']} papa, e still live {age} years and get sons and daughters.")
    lifetime = re.fullmatch(
        rf'And all the days (?:of (?P<father>{name})|that (?P<other>{name}) lived) were (?P<age>{years}) years:(?P<death> and he died\.)?',
        original)
    if lifetime and (age := genesis_five_age(lifetime['age'])) is not None:
        father = lifetime['father'] or lifetime['other']
        plain = (f'{father} live {age} years altogether, den e die.' if lifetime['death']
                 else f'Na {age} years {father} live altogether.')
        return emojify_draft(plain)
    walked = re.fullmatch(
        rf'And Enoch walked with God after he begat Methuselah (?P<age>{years}) years, and begat sons and daughters:',
        original)
    if walked and (age := genesis_five_age(walked['age'])) is not None:
        return emojify_draft(f'After Enoch become Methuselah papa, e still walk with God for {age} years and get sons and daughters.')
    noah = re.fullmatch(
        rf'And Noah was (?P<age>{years}) years old: and Noah begat Shem, Ham, and Japheth\.',
        original)
    if noah and (age := genesis_five_age(noah['age'])) is not None:
        return emojify_draft(f'Noah reach {age} years old; e become Shem, Ham, and Japheth papa.')
    return None


def genz_genesis_five_template(original):
    """Keep Genesis 5 and 11 repeated genealogy facts in a modern draft."""
    name = r'[A-Z][a-z]+'
    years = r'[a-z ]+'
    born = re.fullmatch(
        rf'And (?P<father>{name}) lived (?P<age>{years}) years,? and (?:he )?begat (?P<child>{name}|a son)[:.]',
        original)
    if born and (age := genesis_five_age(born['age'])) is not None:
        detail = (f"{born['child']} was born—his son" if born['child'] != 'a son'
                  else 'he became the father of a son')
        return emojify_draft(f"{born['father']} hit {age}, and {detail}.")
    after = re.fullmatch(
        rf'And (?P<father>{name}) lived after he begat (?P<child>{name}) (?P<age>{years}) years, and begat sons and daughters[:.]',
        original)
    if not after:
        after = re.fullmatch(
            rf'And the days of (?P<father>{name}) after he had begotten (?P<child>{name}) were (?P<age>{years}) years: and he begat sons and daughters:',
            original)
    if after and (age := genesis_five_age(after['age'])) is not None:
        return emojify_draft(f"After {after['child']} was born, {after['father']} kept living for {age} more years, with other sons and daughters joining the family.")
    lifetime = re.fullmatch(
        rf'And all the days (?:of (?P<father>{name})|that (?P<other>{name}) lived) were (?P<age>{years}) years:(?P<death> and he died\.)?',
        original)
    if lifetime and (age := genesis_five_age(lifetime['age'])) is not None:
        father = lifetime['father'] or lifetime['other']
        ending = ' Then he died.' if lifetime['death'] else ''
        return emojify_draft(f"All told, {father}'s years added up to {age}.{ending}")
    walked = re.fullmatch(
        rf'And Enoch walked with God after he begat Methuselah (?P<age>{years}) years, and begat sons and daughters:',
        original)
    if walked and (age := genesis_five_age(walked['age'])) is not None:
        return emojify_draft(f'After Methuselah was born, Enoch kept walking with God for {age} years; other sons and daughters were born too.')
    noah = re.fullmatch(
        rf'And Noah was (?P<age>{years}) years old: and Noah begat Shem, Ham, and Japheth\.',
        original)
    if noah and (age := genesis_five_age(noah['age'])) is not None:
        return emojify_draft(f'Noah hit {age}; he became the father of Shem, Ham, and Japheth.')
    return None


def prompt_for(mode, automatic_emojis=False):
    emoji_instruction = ('Return plain verse text; the caller adds provisional emojis for editorial review.'
                         if automatic_emojis else
                         'Pair every word with one fitting emoji from ❤️ 🙏 ✨ 🔥 🫶 🌍 😭 👀 💯 🕊️.')
    common = ('Preserve every claim, negation, condition, name, speaker, command, promise, image, '
              'and verse boundary. Do not invent speech, events, or commentary. '
              'Use the provided source verses for meaning only; do not copy any existing Pidgin Bible '
              'or another Gen Z Bible edition. Return JSON: {"verses":[{"number":1,"text":"..."}]}. '
              'Keep exactly the input verse numbers and order. ' + emoji_instruction)
    if mode == 'pidgin':
        return ('Write fresh, idiomatic Nigerian Pidgin English Scripture for a standalone reading view. '
                'Use natural Pidgin grammar and vocabulary throughout each whole verse, not English '
                'with one Pidgin word added. Keep solemn passages serious and divine speech authoritative. ' + common)
    return ('Write fresh, vivid AdigunBible Gen Z English Scripture for a standalone reading view. '
            'Use conversational rhythm, natural slang, mood, and emotional weight throughout each verse. '
            'Do not use Yoruba, Hebrew, German, Pidgin, or wording from the separate Adigun-AiBible edition. '
            'Keep solemn passages serious and divine speech authoritative. ' + common)


def validate_rows(rows, wanted, originals, mode):
    if not isinstance(rows, list) or [row.get('number') for row in rows if isinstance(row, dict)] != wanted or len(rows) != len(wanted):
        raise ValueError('Model changed the verse numbers or order')
    cleaned = []
    for row in rows:
        number, text = row['number'], row.get('text')
        if not isinstance(text, str) or not text.strip() or len(text) > 4000:
            raise ValueError(f'Empty or oversized generated verse {number}')
        text = text.strip()
        if '{' in text or '}' in text:
            raise ValueError(f'JSON fragment in generated verse {number}')
        plain = text
        for emoji in PALETTE:
            plain = plain.replace(emoji, '')
        if ARCHAIC_SOURCE_SYNTAX.search(plain) or (mode == 'pidgin' and PIDGIN_SOURCE_SYNTAX.search(plain)):
            raise ValueError(f'Source-like syntax in generated verse {number}')
        if plain.casefold() == originals[number].casefold():
            raise ValueError(f'Source text copied at verse {number}')
        if SequenceMatcher(None, plain.casefold(), originals[number].casefold()).ratio() >= 0.88:
            raise ValueError(f'Source wording too closely copied at verse {number}')
        if mode == 'genz' and re.search(r'\b(?:na so|dey|wey|wahala)\b', plain, re.IGNORECASE):
            raise ValueError(f'Pidgin wording in English-only Gen Z verse {number}')
        words = list(WORD.finditer(text))
        if not words or any(not text[match.end():].startswith(PALETTE) for match in words):
            raise ValueError(f'Word-level emoji coverage failed at verse {number}')
        tokens = [match.group().casefold() for match in words]
        repeated_phrases = Counter(zip(tokens, tokens[1:], tokens[2:]))
        if repeated_phrases and max(repeated_phrases.values()) >= 8:
            raise ValueError(f'Repetitive output loop at verse {number}')
        if re.search(r'[\u0590-\u05ff\u0600-\u06ff]', text):
            raise ValueError(f'Unexpected foreign script in standalone verse {number}')
        cleaned.append({'number': number, 'text': text})
    return cleaned


def reject_copied_mix(row, mix_source):
    plain = row['text']
    for emoji in PALETTE:
        plain = plain.replace(emoji, '')
    if SequenceMatcher(None, plain.casefold(), mix_source.casefold()).ratio() >= 0.88:
        raise ValueError(f'Input wording too closely copied at verse {row["number"]}')


def retain_valid_drafts(rows, originals, mode, repair=False):
    if not isinstance(rows, list) or any(not isinstance(row, dict) or not isinstance(row.get('number'), int)
                                         for row in rows):
        raise ValueError('Malformed existing draft rows')
    numbers = [row['number'] for row in rows]
    if len(set(numbers)) != len(numbers) or not set(numbers) <= set(originals):
        raise ValueError('Invalid existing verse numbers')
    if not repair:
        validate_rows(rows, numbers, originals, mode)
        return rows, []
    kept, rejected = [], []
    for row in rows:
        try:
            validate_rows([row], [row['number']], originals, mode)
            kept.append(row)
        except ValueError as error:
            rejected.append((row['number'], str(error)))
    return kept, rejected


def run_cloudflare(account, token, model, instruction, verses):
    body = json.dumps({
        'messages': [
            {'role': 'system', 'content': instruction},
            {'role': 'user', 'content': json.dumps(verses, ensure_ascii=False)},
        ],
        'max_tokens': 2600,
        'temperature': 0.2,
        'response_format': {'type': 'json_object'},
    }).encode('utf-8')
    url = f'https://api.cloudflare.com/client/v4/accounts/{account}/ai/run/{model}'
    request = urllib.request.Request(url, data=body, headers={
        'Authorization': f'Bearer {token}', 'Content-Type': 'application/json',
    })
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            payload = json.load(response)
    except urllib.error.HTTPError as error:
        if error.code == 401:
            raise RuntimeError('Cloudflare AI returned HTTP 401; the token needs account-scoped Workers AI Read or Write permission') from error
        raise RuntimeError(f'Cloudflare AI returned HTTP {error.code}') from error
    if not payload.get('success'):
        raise RuntimeError(f'Cloudflare AI failed: {payload.get("errors", [])}')
    output = payload.get('result', {}).get('response')
    return parse_model_output(output)


def parse_model_output(output):
    if isinstance(output, str):
        output = json.loads(output.removeprefix('```json').removeprefix('```').removesuffix('```').strip())
    return output.get('verses') if isinstance(output, dict) else output


def run_local(url, model, mode, number, original, feedback='', previous='', following='', revision_hint=''):
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme != 'http' or parsed.hostname not in ('127.0.0.1', 'localhost'):
        raise ValueError('Local model URL must use loopback HTTP')
    if mode == 'pidgin':
        instruction = ('You are a fluent Nigerian Pidgin Bible editor. Preserve Scripture meaning, '
                       'speaker, negations, every action, and every number. Never borrow a fact from '
                       'a neighboring verse. Use natural Pidgin grammar throughout, '
                       'including quoted speech. Rewrite formal English phrases; for example, '
                       '"the evening came" becomes "evening come". For a long source verse, '
                       'use several short Pidgin clauses in the same verse, keeping every claim. '
                       'Return only the verse without a label or explanation.')
        task = (f'Write the whole source verse in your own idiomatic Nigerian Pidgin wording. '
                f'Keep every clause, but never repeat the formal English sentence unchanged. '
                f'Source: {original}')
    else:
        instruction = ('You write original AdigunBible Gen Z English with vivid rhythm and reverence. '
                       'Keep every Scripture fact, speaker, command, and promise. Quoted speech must '
                       'contain only the source speaker’s actual claims; never add slang, addresses, '
                       'interjections, or extra commands inside a quotation. God’s speech stays authoritative. '
                       'Render death as death, not as “done” or “game over”. Preserve serious emotion. '
                       'For a father who begat a child, say he became the father; never imply he gave birth. '
                       'Do not use sexualized slang such as “hot” for beauty, or borrow facts from adjacent verses. '
                       'Use vivid contemporary Gen Z rhythm outside quotations, without filler or jokes. '
                       'Use English only, never Nigerian Pidgin or wording from another edition. '
                       'Return the verse without a label or explanation.')
        task = (f'Rewrite this source verse only in fresh Gen Z English; preserve every claim '
                f'and its verse boundary: {original}')
    if previous and mode == 'pidgin':
        task += f'\nPrevious source verse for context only; do not repeat it: {previous}'
    if following and mode == 'pidgin':
        task += f'\nNext source verse for context only; do not repeat it: {following}'
    if revision_hint:
        task += f'\nEditorial correction to preserve meaning: {revision_hint}'
    if feedback:
        task += f'\nYour previous answer failed validation: {feedback}. Write the whole verse again; obey the language and format requirements.'
        if feedback.startswith(('Source text', 'Source wording', 'Input wording')):
            task += (' Recast each formal phrase in your own contemporary words while keeping its '
                     'exact meaning. For example, “thou shalt surely die” means “you will die for sure”. '
                     'Keep the speaker and every source claim; do not copy the source sentence.')
    body = json.dumps({
        'model': model,
        'messages': [
            {'role': 'system', 'content': instruction},
            {'role': 'user', 'content': task},
        ],
        'max_tokens': min(1200, max(160, 80 + 4 * len(original.split()))),
        'temperature': 0.3,
        'chat_template_kwargs': {'enable_thinking': False},
    }).encode('utf-8')
    request = urllib.request.Request(url, data=body, headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(request, timeout=360) as response:
        payload = json.load(response)
    output = payload['choices'][0]['message']['content'].strip()
    if not output:
        raise ValueError(f'Local model returned no verse {number}')
    return {'number': number, 'text': emojify_draft(output)}


def run_local_batch(url, model, mode, verses):
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme != 'http' or parsed.hostname not in ('127.0.0.1', 'localhost'):
        raise ValueError('Local model URL must use loopback HTTP')
    body = json.dumps({
        'model': model,
        'messages': [
            {'role': 'system', 'content': prompt_for(mode, automatic_emojis=True)},
            {'role': 'user', 'content': json.dumps(verses, ensure_ascii=False)},
        ],
        'max_tokens': 3600,
        'temperature': 0.2,
        'response_format': {'type': 'json_object'},
        'chat_template_kwargs': {'enable_thinking': False},
    }).encode('utf-8')
    request = urllib.request.Request(url, data=body, headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(request, timeout=360) as response:
        payload = json.load(response)
    rows = parse_model_output(payload['choices'][0]['message']['content'])
    if not isinstance(rows, list) or any(not isinstance(row, dict) or
                                         not isinstance(row.get('text'), str) for row in rows):
        raise ValueError('Local model returned malformed batch verses')
    return [{'number': row.get('number'), 'text': emojify_draft(row['text'])} for row in rows]


def save_draft(path, document):
    path.parent.mkdir(parents=True, exist_ok=True)
    pending = path.with_suffix('.json.tmp')
    pending.write_text(json.dumps(document, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    pending.replace(path)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--mode', choices=MODES, required=True)
    parser.add_argument('--book', help='Three-character reader book code, e.g. GEN')
    parser.add_argument('--chapter', type=int)
    parser.add_argument('--max-requests', type=int, default=1, help='Request cap per run (default: 1)')
    parser.add_argument('--chunk-size', type=int, help='Verses per request (default: 1 local, 6 Cloudflare)')
    parser.add_argument('--dry-run', action='store_true')
    parser.add_argument('--repair-invalid', action='store_true',
                        help='Regenerate pending draft rows that fail structural validation')
    parser.add_argument('--continue-on-error', action='store_true',
                        help='Record rejected local verses and continue drafting later verses')
    parser.add_argument('--retry-failed', action='store_true',
                        help='Retry verses previously rejected with --continue-on-error')
    parser.add_argument('--prefer-mix-source', action='store_true',
                        help='Use owned gloss-resolved mixed text as local model input when available')
    parser.add_argument('--revise-verses', help='Comma-separated verse numbers to regenerate in one selected chapter')
    parser.add_argument('--revision-hint', help='Meaning correction for one revised verse')
    parser.add_argument('--provider', choices=('local', 'cloudflare'), default='local')
    parser.add_argument('--local-url', default=LOCAL_URL)
    parser.add_argument('--model', help='Model ID; local default depends on mode')
    args = parser.parse_args(argv)
    if args.chunk_size is None:
        args.chunk_size = 1 if args.provider == 'local' else 6
    if args.max_requests < 1 or not 1 <= args.chunk_size <= 8:
        parser.error('max-requests must be positive and chunk-size must be 1..8')
    if args.provider != 'local' and args.continue_on_error:
        parser.error('--continue-on-error requires the local provider')
    if args.retry_failed and not args.continue_on_error:
        parser.error('--retry-failed requires --continue-on-error')
    if args.prefer_mix_source and args.provider != 'local':
        parser.error('--prefer-mix-source requires the local provider')
    if args.chapter and not args.book:
        parser.error('--chapter requires --book')
    if args.revise_verses and (not args.book or not args.chapter or
                              not re.fullmatch(r'\d+(,\d+)*', args.revise_verses)):
        parser.error('--revise-verses requires --book, --chapter, and comma-separated numbers')
    if args.revision_hint and (not args.revise_verses or ',' in args.revise_verses or
                               len(args.revision_hint) > 300):
        parser.error('--revision-hint requires exactly one revised verse and at most 300 characters')
    source = load_source()
    mix_sources = load_mix_sources(args.mode) if args.prefer_mix_source else {}
    model = args.model or (MODEL if args.provider == 'cloudflare' else LOCAL_MODELS[args.mode])
    book_filter = args.book.upper() if args.book else None
    targets = select_targets(source, book_filter, args.chapter)
    if not targets:
        parser.error('No matching source chapters')
    print(json.dumps({'mode': args.mode, 'provider': args.provider, 'model': model, 'chapters': len(targets),
                      'source_verses': sum(len(source[key]) for key in targets),
                      'request_cap': args.max_requests, 'dry_run': args.dry_run}))
    if args.dry_run:
        return 0
    token = os.environ.get('CLOUDFLARE_API_TOKEN') if args.provider == 'cloudflare' else None
    account = os.environ.get('CLOUDFLARE_ACCOUNT_ID') if args.provider == 'cloudflare' else None
    if args.provider == 'cloudflare' and (not token or not account):
        raise RuntimeError('Cloudflare AI credentials are not available in the environment')
    requests = 0
    for book, chapter in targets:
        originals = source[(book, chapter)]
        path = ROOT / 'data/standalone-drafts' / args.mode / book / f'{chapter}.json'
        document = (json.loads(path.read_text(encoding='utf-8')) if path.exists() else {
            'schemaVersion': 1, 'book': book, 'chapter': chapter, 'mode': args.mode,
            'source': 'local bible.zip', 'sourceSha256': source_hash(originals),
            'model': model, 'provider': args.provider, 'reviewStatus': 'pending',
            'emojiMethod': 'automatic-pending-review' if args.provider == 'local' else 'model',
            'verses': [],
        })
        if (document.get('sourceSha256') != source_hash(originals)
                or document.get('mode') != args.mode
                or document.get('book') != book
                or document.get('chapter') != chapter
                or document.get('model') != model
                or document.get('provider') != args.provider
                or document.get('reviewStatus') != 'pending'):
            raise ValueError(f'Stale or wrong-mode draft: {path}')
        existing, rejected = retain_valid_drafts(document.get('verses', []), originals,
                                                 args.mode, args.repair_invalid)
        failed = document.get('failedVerses', {})
        if not isinstance(failed, dict) or any(not str(number).isdigit() or
               int(number) not in originals or not isinstance(reason, str)
               for number, reason in failed.items()):
            raise ValueError(f'Invalid failed-verse records: {path}')
        revisions = {int(number) for number in args.revise_verses.split(',')} if args.revise_verses else set()
        if not revisions <= set(originals):
            parser.error('A revision verse number is outside the selected chapter')
        existing = [row for row in existing if row['number'] not in revisions]
        for number in revisions:
            failed.pop(str(number), None)
        if rejected or revisions:
            document['verses'] = existing
            document.setdefault('reviewIssues', []).extend(
                f'Verse {number} regenerated after {reason}; review the replacement.'
                for number, reason in rejected)
            document['reviewIssues'].extend(
                f'Verse {number} regenerated by request; review the replacement.'
                for number in sorted(revisions))
            save_draft(path, document)
            print(json.dumps({'book': book, 'chapter': chapter, 'rejected_draft_rows': rejected}))
        completed = [row['number'] for row in existing]
        missing = [number for number in sorted(originals) if number not in completed and
                   (not args.continue_on_error or args.retry_failed or str(number) not in failed)]
        if args.provider == 'local':
            templated = []
            for number in missing:
                original = originals[number]
                day = pidgin_day_marker(original) if args.mode == 'pidgin' else None
                genealogy = pidgin_genealogy_template(original) if args.mode == 'pidgin' else None
                genesis = ((pidgin_genesis_five_template if args.mode == 'pidgin'
                            else genz_genesis_five_template)(original)
                           if book == 'GEN' and chapter in (5, 11) else None)
                template = day or genealogy or genesis
                if template:
                    row = validate_rows([{'number': number, 'text': template}],
                                        [number], originals, args.mode)[0]
                    row['draftMethod'] = ('day-marker-template' if day else
                                          'genealogy-template' if genealogy else
                                          'genesis-five-template' if chapter == 5 else
                                          'genesis-eleven-template')
                    document['verses'].append(row)
                    failed.pop(str(number), None)
                    templated.append(number)
            if templated:
                document['verses'].sort(key=lambda row: row['number'])
                if failed:
                    document['failedVerses'] = failed
                else:
                    document.pop('failedVerses', None)
                save_draft(path, document)
                templated_set = set(templated)
                missing = [number for number in missing if number not in templated_set]
        for offset in range(0, len(missing), args.chunk_size):
            batch = missing[offset:offset + args.chunk_size]
            payload = [{'number': number, 'text': originals[number]} for number in batch]
            if args.provider == 'local' and len(batch) > 1:
                if requests >= args.max_requests:
                    print(json.dumps({'requests_used': requests, 'next': f'{book} {chapter}:{batch[0]}',
                                      'status': 'request cap reached'}))
                    return 0
                model_payload = [{'number': number,
                                  'text': mix_sources.get((book, chapter, number), originals[number])}
                                 for number in batch]
                try:
                    requests += 1
                    generated = run_local_batch(args.local_url, model, args.mode, model_payload)
                    if [row.get('number') for row in generated] != batch:
                        raise ValueError('Model changed the verse numbers or order')
                except (ValueError, KeyError) as error:
                    if not args.continue_on_error:
                        raise ValueError(f'Local batch failed {book} {chapter}:{batch[0]}–{batch[-1]}: {error}') from error
                    for number in batch:
                        failed[str(number)] = str(error)
                    document['failedVerses'] = failed
                    save_draft(path, document)
                    print(json.dumps({'book': book, 'chapter': chapter, 'verses': batch,
                                      'status': 'rejected batch', 'reason': str(error)}))
                    continue
                cleaned, rejected_batch = [], {}
                for row in generated:
                    number = row['number']
                    try:
                        candidate = validate_rows([row], [number], originals, args.mode)[0]
                        model_input = mix_sources.get((book, chapter, number))
                        if model_input is not None:
                            reject_copied_mix(candidate, model_input)
                            candidate['draftInput'] = 'reader-mix-glossed'
                            candidate['draftInputSha256'] = hashlib.sha256(model_input.encode('utf-8')).hexdigest()
                        candidate['draftMethod'] = 'local-batch-pending-review'
                        cleaned.append(candidate)
                        failed.pop(str(number), None)
                    except ValueError as error:
                        if not args.continue_on_error:
                            raise ValueError(f'Local batch failed {book} {chapter}:{number}: {error}') from error
                        failed[str(number)] = str(error)
                        rejected_batch[number] = str(error)
                if failed:
                    document['failedVerses'] = failed
                else:
                    document.pop('failedVerses', None)
                document['verses'].extend(cleaned)
                document['verses'].sort(key=lambda row: row['number'])
                save_draft(path, document)
                if rejected_batch:
                    print(json.dumps({'book': book, 'chapter': chapter,
                                      'status': 'rejected batch rows', 'verses': rejected_batch}))
                continue
            day_template = (pidgin_day_marker(originals[batch[0]])
                            if args.provider == 'local' and args.mode == 'pidgin' else None)
            genealogy_template = (pidgin_genealogy_template(originals[batch[0]])
                                  if args.provider == 'local' and args.mode == 'pidgin' else None)
            genesis_five_template = (
                (pidgin_genesis_five_template if args.mode == 'pidgin'
                 else genz_genesis_five_template)(originals[batch[0]])
                if args.provider == 'local' and book == 'GEN' and chapter in (5, 11) else None)
            template = day_template or genealogy_template or genesis_five_template
            if args.provider == 'local':
                number = batch[0]
                model_input = mix_sources.get((book, chapter, number), originals[number])
                if template:
                    cleaned = validate_rows([{'number': number, 'text': template}], batch, originals, args.mode)
                    cleaned[0]['draftMethod'] = ('day-marker-template' if day_template else
                                                 'genealogy-template' if genealogy_template else
                                                 'genesis-five-template')
                else:
                    feedback = ''
                    for attempt in range(3):
                        if requests >= args.max_requests:
                            print(json.dumps({'requests_used': requests, 'next': f'{book} {chapter}:{number}',
                                              'status': 'request cap reached'}))
                            return 0
                        generated = [run_local(args.local_url, model, args.mode, number,
                                               model_input, feedback,
                                               originals.get(number - 1, ''), originals.get(number + 1, ''),
                                               args.revision_hint or '')]
                        requests += 1
                        try:
                            cleaned = validate_rows(generated, batch, originals, args.mode)
                            if model_input != originals[number]:
                                reject_copied_mix(cleaned[0], model_input)
                                cleaned[0]['draftInput'] = 'reader-mix-glossed'
                                cleaned[0]['draftInputSha256'] = hashlib.sha256(model_input.encode('utf-8')).hexdigest()
                            break
                        except ValueError as error:
                            feedback = str(error)
                            if attempt == 2:
                                if not args.continue_on_error:
                                    raise ValueError(f'Local model failed {book} {chapter}:{number} after 3 tries: {feedback}') from error
                                failed[str(number)] = feedback
                                document['failedVerses'] = failed
                                save_draft(path, document)
                                print(json.dumps({'book': book, 'chapter': chapter, 'verse': number,
                                                  'status': 'rejected after 3 tries', 'reason': feedback}))
                                cleaned = []
            else:
                if requests >= args.max_requests:
                    print(json.dumps({'requests_used': requests, 'next': f'{book} {chapter}',
                                      'status': 'request cap reached'}))
                    return 0
                generated = run_cloudflare(account, token, model, prompt_for(args.mode), payload)
                requests += 1
                cleaned = validate_rows(generated, batch, originals, args.mode)
            if not cleaned:
                continue
            if str(batch[0]) in failed:
                del failed[str(batch[0])]
                if not failed:
                    document.pop('failedVerses', None)
            document['verses'].extend(cleaned)
            document['verses'].sort(key=lambda row: row['number'])
            save_draft(path, document)
        print(json.dumps({'book': book, 'chapter': chapter, 'generated_verses': len(document['verses']),
                          'source_verses': len(originals), 'reviewStatus': 'pending'}))
    print(json.dumps({'requests_used': requests, 'status': 'draft generation complete'}))
    return 0


if __name__ == '__main__':
    sys.exit(main())
