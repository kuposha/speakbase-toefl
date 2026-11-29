import io
import json
import unittest
from collections import Counter
from unittest.mock import Mock, patch
from test_grammar_pilot import app
import run_acceptance as runner
import writing_acceptance as writing

class Acceptance33Tests(unittest.TestCase):
    def test_inventory(self):
        jobs=list(runner.jobs('all'))
        self.assertEqual(Counter(x[0] for x in jobs),{'writing':60,'speaking':27,'grammar':25})
        self.assertEqual(len({x[2]['id'] for x in jobs}),112)
        self.assertEqual(len({(c['form'],c['position']) for c in writing.cases() if c['expectation']=='model'}),48)
    def test_unavailable_health_no_inference(self):
        fake=Mock(return_value={'ok':True,'token_configured':True,'ollama_available':False,'language_model_ready':False})
        out=io.StringIO();code,counts=runner.run('writing',out,'secret-token',fake)
        self.assertEqual(code,2);self.assertEqual(counts['not_run'],60);fake.assert_called_once_with('/health','secret-token')
        self.assertNotIn('secret-token',out.getvalue())
    def test_interruption_preserves_records(self):
        health={k:True for k in ('ok','token_configured','ollama_available','language_model_ready')}
        calls=[]
        def fake(path, token, payload=None):
            calls.append(path)
            if payload is None:return health
            if len(calls)>2:raise TimeoutError('secret-token')
            return {}
        out=io.StringIO();code,counts=runner.run('writing',out,'secret-token',fake)
        self.assertEqual(code,2);self.assertEqual(counts,{'planned':60,'passed':0,'failed':1,'blocked':1,'not_run':58})
        self.assertNotIn('secret-token',out.getvalue());self.assertEqual([x['status'] for x in map(json.loads,out.getvalue().splitlines()) if x['event']=='case'],['fail','blocked'])
    def result(self,case,task=5,other=5):
        fields=app.rubric_for(case['payload']['task_type'])[1];criteria={k:other for k in fields};criteria[fields[0]]=task
        return {'task_type':case['payload']['task_type'],'rubric_version':'writing-practice-2','assessment_basis':'written_language','criteria':criteria,'practice_estimate':min(task,int(sum(criteria.values())/5+.5)),'issues':[]}
    def test_writing_expected_outcomes_and_quotes(self):
        for case in writing.cases():
            with self.subTest(case=case['id']):
                task={'offtopic':0,'partial':2}.get(case['expectation'],5)
                result=self.result(case,task)
                self.assertTrue(writing.check(case,result))
                result['issues']=[{'quote':'fabricated nonexistent quote'}]
                self.assertFalse(writing.check(case,result))
    @patch.object(app.requests,'post')
    def test_writing_score_gate_and_version(self,post):
        for task in ('write_email','academic_discussion'):
            fields=app.rubric_for(task)[1]
            for value in range(6):
                criteria={k:5 for k in fields};criteria[fields[0]]=value
                response=Mock();response.json.return_value={'message':{'content':json.dumps({'practice_estimate':5,'criteria':criteria,'strengths':[],'issues':[],'next_steps':[]})}};post.return_value=response
                result=app.call_ollama(task,'Please write an answer.','I would like to visit.')
                self.assertEqual(result['practice_estimate'],value);self.assertEqual(result['rubric_version'],'writing-practice-2')
    @patch.object(app,'require_token')
    @patch.object(app.requests,'get')
    def test_health_http_and_malformed_inventory(self,get,auth):
        for data in ({},{'models':{}},{'models':[None]},{'models':[{'name':app.OLLAMA_MODEL}]},{'models':[]}):
            response=Mock();response.json.return_value=data;get.return_value=response
            health=app.health('test');expected=data.get('models')==[{'name':app.OLLAMA_MODEL}]
            self.assertEqual(health['language_model_ready'],expected)
            self.assertEqual(health['ollama_available'],data=={'models':[]} or expected)
        response.raise_for_status.side_effect=app.requests.HTTPError('not ready')
        self.assertFalse(app.health('test')['ollama_available'])

if __name__=='__main__':unittest.main()
