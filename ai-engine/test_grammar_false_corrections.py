"""Narrow false-correction guards; no automatic score alterations."""
import unittest,json
from unittest.mock import patch,Mock
from test_grammar_pilot import app
from grammar_compact_feedback import explicit_task_only_issue,explicit_valid_grammar_replacement,optional_that_only_edit

def issue(q,c,e="Неверная форма.",r="Grammar"):
    return dict(quote=q,correction=c,explanation=e,rule=r,severity="major")

class FalseCorrectionGuard(unittest.TestCase):
    def test_explicit_content_only(self):
        self.assertTrue(explicit_task_only_issue(issue("Water freezes.","I study.","Ответ не соответствует теме учебной деятельности.","Topic mismatch: study")))
        self.assertFalse(explicit_task_only_issue(issue("I has finished.","I have finished.","В задании требуется Present Perfect; неверная форма have/has.")))
    def test_explicit_valid_requirement(self):
        self.assertTrue(explicit_valid_grammar_replacement(issue("I have not finished yet.","I have never finished.","Форма грамматически верна, но в задании требуется never.")))
        self.assertFalse(explicit_valid_grammar_replacement(issue("I have never saw it.","I have never seen it.","В задании требуется Present Perfect; неверная форма V3.")))
    def test_that_narrow_rule(self):
        for a,b in [("The results show we have been working.","The results show that we have been working."),("I think that she is right.","I think she is right."),("They said he would come.","They said that he would come.")]:
            self.assertTrue(optional_that_only_edit(issue(a,b)))
        for a,b in [("I believe that.","I believe."),("I know that man.","I know man."),("I think she go.","I think that she goes."),("I insisted she go.","I insisted that she go."),("The book that she has.","The book she has.")]:
            self.assertFalse(optional_that_only_edit(issue(a,b)))
    @patch.object(app.requests,"post")
    @patch.object(app,"AI_TOKEN","test")
    def test_real_contract_rejects_not_erases(self,post):
        text="I have not finished yet."
        card=app.GRAMMAR_CATALOG["A2-05"]["items"]["W1"]
        payload=app.CurriculumAnswer(lesson_id="A2-05",item_id="W1",prompt=card["prompt"],response=text)
        raw=dict(task_relevance="partial",task_fulfilment=2,grammar_accuracy=4,target_control=4,naturalness=4,issues=[issue(text,"I have never finished.","Форма грамматически верна, но в задании требуется never.")],improved_version=text)
        reply=Mock();reply.json.return_value={"message":{"content":json.dumps(raw)}};post.return_value=reply
        with patch.object(app,"GRAMMAR_FALSE_CORRECTION_EXPERIMENT",True),patch.object(app,"COMPACT_GRAMMAR_SUMMARY_EXPERIMENT",True):
            with self.assertRaises(app.HTTPException) as e:app.evaluate_curriculum(payload,"test")
            self.assertEqual(e.exception.status_code,502);self.assertEqual(post.call_count,2)
            self.assertIn("DIFFERENT valid constructions",post.call_args.kwargs["json"]["messages"][0]["content"])
    @patch.object(app.requests,"post")
    @patch.object(app,"AI_TOKEN","test")
    def test_default_and_corrected_retry_preserve_model_scores(self,post):
        text="I have not finished yet."
        card=app.GRAMMAR_CATALOG["A2-05"]["items"]["W1"]
        payload=app.CurriculumAnswer(lesson_id="A2-05",item_id="W1",prompt=card["prompt"],response=text)
        raw=dict(task_relevance="partial",task_fulfilment=2,grammar_accuracy=4,target_control=4,naturalness=4,issues=[],improved_version=text)
        bad={**raw,"issues":[issue(text,"I have never finished.","Форма грамматически верна, но в задании требуется never.")]}
        def reply(data):
            r=Mock();r.json.return_value={"message":{"content":json.dumps(data)}};return r
        with patch.object(app,"GRAMMAR_FALSE_CORRECTION_EXPERIMENT",False),patch.object(app,"COMPACT_GRAMMAR_SUMMARY_EXPERIMENT",True):
            post.return_value=reply(raw);out=app.evaluate_curriculum(payload,"test")
            self.assertNotIn("DIFFERENT valid constructions",post.call_args.kwargs["json"]["messages"][0]["content"])
        post.reset_mock();post.side_effect=[reply(bad),reply(raw)]
        with patch.object(app,"GRAMMAR_FALSE_CORRECTION_EXPERIMENT",True),patch.object(app,"COMPACT_GRAMMAR_SUMMARY_EXPERIMENT",True):
            out=app.evaluate_curriculum(payload,"test")
            self.assertEqual(post.call_count,2)
            for k,v in raw.items():self.assertEqual(out[k],v)
if __name__=="__main__":unittest.main()
