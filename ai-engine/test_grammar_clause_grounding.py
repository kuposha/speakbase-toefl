"""Factual clause grounding; reject unsupported error rationale, never adjust scores."""
import json,unittest
from unittest.mock import Mock,patch
from test_grammar_pilot import app
from grammar_compact_feedback import contradicted_never_claim

def issue(q,c,e,r="Present Perfect"):
    return dict(quote=q,correction=c,explanation=e,rule=r,severity="major")

class ClauseGrounding(unittest.TestCase):
    def test_exact_contradiction_and_conservative_scope(self):
        for q in ["I have not __tested__ it yet.","She hasn't finished yet.","He has not seen the film yet."]:
            self.assertTrue(contradicted_never_claim(issue(q,"I have never tested it yet.","В предложении с never не должно быть additional not.")))
        for q,e in [("I have not never seen it yet.","Перед never лишнее not."),("I have not took it yet.","Неверная форма V3; never не требуется."),("I have not finished.","Избыточное not с never."),("I have not finished yet.","В задании требуется never.")]:
            self.assertFalse(contradicted_never_claim(issue(q,"I have finished.",e)))
    @patch.object(app.requests,"post")
    @patch.object(app,"AI_TOKEN","test")
    def test_factual_contradiction_forces_full_retry(self,post):
        text="I have never tried a course. I have not finished it yet."
        card=app.GRAMMAR_CATALOG["A2-05"]["items"]["W1"]
        payload=app.CurriculumAnswer(lesson_id="A2-05",item_id="W1",prompt=card["prompt"],response=text)
        good=dict(task_relevance="partial",task_fulfilment=2,grammar_accuracy=5,target_control=4,naturalness=4,issues=[],improved_version=text)
        bad={**good,"issues":[issue("I have not finished it yet.","I have never finished it yet.","В предложении с never лишнее not.")]}
        def reply(data):
            r=Mock();r.json.return_value={"message":{"content":json.dumps(data)}};return r
        with patch.object(app,"GRAMMAR_CLAUSE_GROUNDING_EXPERIMENT",True),patch.object(app,"COMPACT_GRAMMAR_SUMMARY_EXPERIMENT",True):
            post.side_effect=[reply(bad),reply(good)]
            out=app.evaluate_curriculum(payload,"test")
            self.assertEqual(post.call_count,2)
            self.assertIn("requires never and not in the same clause",post.call_args.kwargs["json"]["messages"][0]["content"])
            for k,v in good.items():self.assertEqual(out[k],v)
            post.reset_mock();post.side_effect=[reply(bad),reply(bad)]
            with self.assertRaises(app.HTTPException) as e:app.evaluate_curriculum(payload,"test")
            self.assertEqual(e.exception.status_code,502)
    @patch.object(app.requests,"post")
    @patch.object(app,"AI_TOKEN","test")
    def test_disabled_default_does_not_change_other_contracts(self,post):
        self.assertFalse(app.GRAMMAR_CLAUSE_GROUNDING_EXPERIMENT)
if __name__=="__main__":unittest.main()
