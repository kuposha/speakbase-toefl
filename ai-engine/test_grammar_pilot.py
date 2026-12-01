"""Past Simple/Present Simple endpoint contract tests. Ollama is mocked; no inference."""
import json
import sys
import types
import unittest
from unittest.mock import patch, Mock

# The grammar endpoint does not need the pronunciation engine. Mock only the unavailable import.
if 'openpronounce' not in sys.modules:
    sys.modules['openpronounce'] = types.SimpleNamespace(assess=None, load_audio=None)
import app
from fastapi import HTTPException
from pydantic import ValidationError

class GrammarPilotContract(unittest.TestCase):
    def payload(self, lesson='A2-01', response='I goed to college yesterday.'):
        return app.GrammarReviewPayload(lesson_id=lesson,topic='Past Simple' if lesson=='A2-01' else 'Present Simple',task_type='guided_production',prompt='Write four sentences about yesterday.',response=response)

    def reply(self, field='past_simple_control', quote='goed'):
        return {'overall_feedback':'Разбор ответа.', 'task_fulfilment':2, 'grammar_accuracy':3, field:2, 'naturalness':3, 'strengths':['Есть указание времени.'], 'issues':[{'quote':quote,'explanation':'Неверная форма.','correction':'went','rule':'V2'}], 'improved_version':'I went to college yesterday.', 'next_step':'Повтори формы go.'}

    def stub(self, data):
        response=Mock();response.json.return_value={'message':{'content':json.dumps(data)}};return response

    @patch.object(app.requests,'post')
    def test_past_simple_schema_and_prompt(self, post):
        post.return_value=self.stub(self.reply())
        result=app.assess_grammar_response(self.payload())
        self.assertEqual(result['lesson_id'],'A2-01');self.assertEqual(result['past_simple_control'],2)
        self.assertEqual(result['rubric_version'],'grammar-pilot-20261128.2')
        request=post.call_args.kwargs['json'];self.assertIn('Past Simple',request['messages'][0]['content']);self.assertIn('past_simple_control',request['format']['required']);self.assertNotIn('present_simple_control',request['format']['required'])

    @patch.object(app.requests,'post')
    def test_a1_schema_compatible(self, post):
        post.return_value=self.stub(self.reply('present_simple_control','go'))
        result=app.assess_grammar_response(self.payload('A1-05','I go to college.'))
        self.assertEqual(result['present_simple_control'],2);self.assertIn('Present Simple affirmative',post.call_args.kwargs['json']['messages'][0]['content'])

    @patch.object(app.requests,'post')
    def test_fabricated_quote_rejected(self, post):
        post.return_value=self.stub(self.reply(quote='never present'))
        with self.assertRaises(HTTPException) as e:app.assess_grammar_response(self.payload())
        self.assertEqual(e.exception.status_code,502)

    @patch.object(app.requests,'post')
    def test_non_english_never_calls_model(self, post):
        with self.assertRaises(HTTPException) as e:app.assess_grammar_response(self.payload(response='ффф'))
        self.assertEqual(e.exception.status_code,422);post.assert_not_called()

    def test_unsupported_lesson_rejected(self):
        with self.assertRaises(ValidationError):self.payload('A2-02')

if __name__=='__main__':unittest.main()
