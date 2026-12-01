"""New Speaking rubric and endpoint contracts; inference and audio decoding are mocked."""
import asyncio
from io import BytesIO
import json
import unittest
from unittest.mock import Mock, patch
from starlette.datastructures import UploadFile
from test_grammar_pilot import app

VERSION = 'speaking-practice-2'
QUESTION = 'How could a student radio station correct an inaccurate report?'
TRANSCRIPT = 'It could explain the mistake and publish a correction.'
FIELDS = {'task_response':4, 'elaboration':3, 'coherence':4, 'grammar':4, 'vocabulary':3}

class SpeakingPractice29(unittest.TestCase):
    def setUp(self):
        auth = patch.object(app, 'AI_TOKEN', 'test-speaking')
        auth.start()
        self.addCleanup(auth.stop)

    def reply(self, **updates):
        result = Mock()
        result.json.return_value = {'message': {'content':json.dumps({
            'practice_estimate':5, 'criteria':FIELDS, 'strengths':['Ответ по теме.'], 'issues':[], 'next_steps':['Добавь детали.'], **updates})}}
        return result

    def text(self, task='interview', expected=''):
        return app.evaluate_speaking_text(app.SpeakingTextPayload(task_type=task, prompt=QUESTION, transcript=TRANSCRIPT,
                                           expected_text=expected, rubric_version=VERSION), 'test-speaking')

    def audio(self, task='interview', expected=''):
        file = UploadFile(file=BytesIO(b'synthetic-not-real-audio'), filename='test.wav')
        return asyncio.run(app.evaluate_speaking(file, task, QUESTION, expected, '', 'test-speaking', VERSION))

    @patch.object(app.requests, 'post')
    def test_text_separate_grammar_vocabulary_and_deterministic_score(self, post):
        post.return_value = self.reply()
        result = self.text()
        self.assertEqual(result['criteria'], FIELDS)
        self.assertEqual(result['practice_estimate'], 4)
        self.assertEqual(result['rubric_version'], VERSION)
        self.assertFalse(result['pronunciation_assessed'])
        self.assertNotIn('pronunciation',result)
        data = post.call_args.kwargs['json']
        self.assertIn('Accept different viewpoints', data['messages'][0]['content'])
        self.assertIn(QUESTION, data['messages'][1]['content'])
        self.assertEqual(set(data['format']['properties']['criteria']['required']),set(FIELDS))

    @patch.object(app.requests, 'post')
    def test_offtopic_and_limited_task_response_cap(self, post):
        for task_response in (0,1,2):
            post.return_value = self.reply(criteria={**FIELDS,'task_response':task_response})
            self.assertEqual(self.text()['practice_estimate'],task_response)

    @patch.object(app.requests, 'post')
    def test_reject_legacy_shape_fabricated_quote_and_bad_score(self, post):
        for changes in [dict(criteria={'task_response':4,'elaboration':4,'coherence':4,'grammar_vocabulary':4}),
                        dict(issues=[{'quote':'invented','issue':'Ошибка','suggestion':'correct'}]),
                        dict(criteria={**FIELDS,'grammar':True})]:
            post.return_value=self.reply(**changes)
            with self.assertRaises(app.HTTPException) as error:self.text()
            self.assertEqual(error.exception.status_code,502)

    @patch.object(app.requests, 'post')
    @patch.object(app, 'assess')
    @patch.object(app, 'load_audio')
    def test_audio_interview_separate_experimental_metrics(self, load, assess, post):
        assess.return_value={'reliable':True,'transcript':TRANSCRIPT,'scores':{'accuracy':88,'fluency':72,'prosodic':65}}
        post.return_value=self.reply()
        result=self.audio()
        self.assertEqual(result['rubric_version'],VERSION)
        self.assertEqual(result['criteria'],FIELDS)
        self.assertEqual(result['pronunciation']['scores'],{'accuracy':88.0,'fluency':72.0,'prosodic':65.0})
        self.assertTrue(result['pronunciation_assessed'])
        self.assertEqual(result['practice_estimate'],4)
        self.assertEqual(result['transcript'],TRANSCRIPT)

    @patch.object(app.requests,'post')
    @patch.object(app,'assess')
    @patch.object(app,'load_audio')
    def test_unreliable_audio_never_infers_language_score(self, load, assess, post):
        assess.return_value={'reliable':False,'transcript':TRANSCRIPT,'scores':{'accuracy':90}}
        result=self.audio()
        self.assertFalse(result['reliable'])
        self.assertIsNone(result['practice_estimate'])
        post.assert_not_called()

    @patch.object(app.requests,'post')
    @patch.object(app,'assess')
    @patch.object(app,'load_audio')
    def test_repeat_v2_text_and_audio_do_not_use_language_model(self, load, assess, post):
        text=self.text('listen_repeat',TRANSCRIPT)
        self.assertEqual(text['rubric_version'],VERSION)
        self.assertEqual(text['exactness_percent'],100)
        self.assertFalse(text['pronunciation_assessed'])
        assess.return_value={'reliable':True,'transcript':TRANSCRIPT,'scores':{'accuracy':80,'fluency':75}}
        audio=self.audio('listen_repeat',TRANSCRIPT)
        self.assertEqual(audio['rubric_version'],VERSION)
        self.assertEqual(audio['exactness_percent'],100)
        self.assertTrue(audio['pronunciation_assessed'])
        post.assert_not_called()

    @patch.object(app.requests, 'post')
    @patch.object(app, 'assess')
    @patch.object(app, 'load_audio')
    def test_http_json_and_multipart_version_routing(self, load, assess, post):
        from fastapi.testclient import TestClient
        client=TestClient(app.app)
        post.return_value=self.reply()
        data={'task_type':'interview','prompt':QUESTION,'transcript':TRANSCRIPT,'rubric_version':VERSION}
        self.assertEqual(client.post('/api/speaking-text',json=data).status_code,401)
        headers={'X-Speakbase-Token':'test-speaking'}
        text=client.post('/api/speaking-text',json=data,headers=headers)
        self.assertEqual(text.status_code,200);self.assertEqual(text.json()['rubric_version'],VERSION)
        assess.return_value={'reliable':True,'transcript':TRANSCRIPT,'scores':{'accuracy':88,'fluency':72}}
        audio=client.post('/api/speaking',data={'task_type':'interview','prompt':QUESTION,'rubric_version':VERSION},files={'file':('test.wav',b'synthetic','audio/wav')},headers=headers)
        self.assertEqual(audio.status_code,200);self.assertEqual(audio.json()['rubric_version'],VERSION)
        self.assertTrue(audio.json()['pronunciation_assessed'])
        self.assertEqual(client.post('/api/speaking-text',json={**data,'rubric_version':'unknown'},headers=headers).status_code,422)

if __name__ == '__main__':unittest.main()
