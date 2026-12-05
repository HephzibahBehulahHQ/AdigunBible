"""Exercise the installed native grammar parser without loading model weights."""
import json
from pathlib import Path
import runpy
from llama_cpp import LlamaGrammar

module = runpy.run_path(str(Path(__file__).with_name('standalone-versions.py')))

class GrammarProbe:
    def create_chat_completion(self, **kwargs):
        LlamaGrammar.from_json_schema(json.dumps(kwargs['response_format']['schema']), verbose=False)
        source = json.loads(kwargs['messages'][1]['content'])
        rows = [{'number': row['number'], 'words': [{'word': 'Draft', 'emoji': '✨'}]} for row in source]
        return {'choices': [{'message': {'content': json.dumps({'verses': rows})}}]}

for count in [1, 2, 4, 6, 8]:
    source = [{'number': number, 'text': 'Grammar probe only.'} for number in range(1, count + 1)]
    result = module['run_local'](GrammarProbe(), 'Compile the format only.', source)
    assert [row['number'] for row in result] == list(range(1, count + 1))
print('Native structured-output grammars parsed for all supported batch sizes; no inference was run.')
