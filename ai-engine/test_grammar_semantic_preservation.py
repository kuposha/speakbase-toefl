"""Temporal negation meaning is preserved; no automatic grades or corrections."""
import json,unittest
from unittest.mock import Mock,patch
from test_grammar_pilot import app
from grammar_compact_feedback import unlicensed_temporal_negation_edit
def issue(q,c):
    return dict(quote=q,correction=c,explanation="Измени отрицание.",rule="Present Perfect",severity="major")
class SemanticPreservation(unittest.TestCase):
    def test_non_equivalent_temporal_negation(self):
        for q,c in [("I have not checked the figures yet.","I have never checked the figures."),("She hasn't signed the form yet.","She has never signed the form yet."),("They have never visited this lab.","They have not visited this lab yet."),("He has not __seen__ the notice yet.","He has never seen the notice.")]:
            self.assertTrue(unlicensed_temporal_negation_edit(issue(q,c)),(q,c))
    def test_no_blanket_ban_on_real_corrections(self):
        for q,c in [("I have not saw it yet.","I have not seen it yet."),("She hasn't wrote it yet.","She hasn't written it yet."),("I have not finished yet.","I haven't finished yet."),("I have not never seen it.","I have never seen it."),("I have never wrote it.","I have never written it."),("I have not finished yet.","I have never seen it."),("They have not paid.","They have never paid.")]:
            self.assertFalse(unlicensed_temporal_negation_edit(issue(q,c)),(q,c))
    @patch.object(app.requests,"post")
    @patch.object(app,"AI_TOKEN","test")
    def test_retry_or_refusal_not_score_manipulation(self,post):
        text="She has not signed the form yet."
        card=app.GRAMMAR_CATALOG["A2-05"]["items"]["W1"]
        payload=app.CurriculumAnswer(lesson_id="A2-05",item_id="W1",prompt=card["prompt"],response=text)
        good=dict(task_relevance="partial",task_fulfilment=2,grammar_accuracy=5,target_control=4,naturalness=4,issues=[],improved_version=text)
        bad={**good,"issues":[issue(text,"She has never signed the form.")]}
        def reply(data):
            r=Mock();r.json.return_value={"message":{"content":json.dumps(data)}};return r
        with patch.object(app,"GRAMMAR_SEMANTIC_PRESERVATION_EXPERIMENT",True),patch.object(app,"COMPACT_GRAMMAR_SUMMARY_EXPERIMENT",True):
            post.side_effect=[reply(bad),reply(good)]
            out=app.evaluate_curriculum(payload,"test")
            self.assertEqual(post.call_count,2)
            self.assertIn("Never and not yet have different meanings",post.call_args.kwargs["json"]["messages"][0]["content"])
            for k,v in good.items():self.assertEqual(out[k],v)
            post.reset_mock();post.side_effect=[reply(bad),reply(bad)]
            with self.assertRaises(app.HTTPException) as e:app.evaluate_curriculum(payload,"test")
            self.assertEqual(e.exception.status_code,502)
    def test_default_off(self):self.assertFalse(app.GRAMMAR_SEMANTIC_PRESERVATION_EXPERIMENT)
if __name__=="__main__":unittest.main()
