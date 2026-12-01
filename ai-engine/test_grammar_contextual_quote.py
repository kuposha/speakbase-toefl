"""Contextual quote protocol: no relaxed validators or score coercion."""
import json,unittest
from unittest.mock import Mock,patch
from test_grammar_pilot import app

class ContextualQuoteProtocol(unittest.TestCase):
    def setUp(self):
        for name,value in (("AI_TOKEN","test"),("COMPACT_GRAMMAR_SUMMARY_EXPERIMENT",True),("GRAMMAR_RECONSTRUCTED_FEEDBACK_EXPERIMENT",True)):
            p=patch.object(app,name,value);p.start();self.addCleanup(p.stop)
        card=app.GRAMMAR_CATALOG["A2-05"]["items"]["W1"]
        self.response="I has finished the report. She has finished the lesson."
        self.payload=app.CurriculumAnswer(lesson_id="A2-05",item_id="W1",prompt=card["prompt"],response=self.response)
    def reply(self,quote,correction):
        r=Mock()
        raw=dict(task_relevance="partial",task_fulfilment=2,grammar_accuracy=3,target_control=3,naturalness=4,issues=[dict(quote=quote,correction=correction,explanation="Согласуй подлежащее и сказуемое.",rule="Subject-verb agreement",severity="major")],improved_version="")
        r.json.return_value={"message":{"content":json.dumps(raw)}}
        return r
    @patch.object(app.requests,"post")
    def test_context_disambiguates_without_touching_correct_occurrence(self,post):
        post.return_value=self.reply("I has finished the report.","I have finished the report.")
        out=app.evaluate_curriculum(self.payload,"test")
        self.assertEqual(out["improved_version"],"I have finished the report. She has finished the lesson.")
        self.assertEqual(out["target_control"],3)
        self.assertEqual(out["issues"][0]["quote"],"I has finished the report.")
        self.assertEqual(post.call_count,1)
        prompt=post.call_args.kwargs["json"]["messages"][0]["content"]
        self.assertIn("complete affected clause or sentence",prompt)
        self.assertIn("each real language error",prompt)
        self.assertNotIn("exact shortest quote",prompt)
        self.assertNotIn("English improved_version.",prompt)
        self.assertNotIn("at most two strengths",prompt)
        self.assertIn("Judge the explicit task",prompt)
        self.assertIn("Rubric:",prompt)
        self.assertIn("For no relevance, also return improved_version as the empty string",prompt)
        self.assertNotIn("improved_version must be nonempty English",prompt)
        self.assertIn("A major error in the required target construction",prompt)
    @patch.object(app.requests,"post")
    def test_ambiguous_still_rejected(self,post):
        post.return_value=self.reply("has finished","have finished")
        with self.assertRaises(app.HTTPException) as exc:app.evaluate_curriculum(self.payload,"test")
        self.assertEqual(exc.exception.status_code,502)
        self.assertEqual(post.call_count,2)
    @patch.object(app.requests,"post")
    def test_retry_resolves_only_with_unique_quote(self,post):
        post.side_effect=[self.reply("has finished","have finished"),self.reply("I has finished the report.","I have finished the report.")]
        out=app.evaluate_curriculum(self.payload,"test")
        self.assertEqual(out["improved_version"],"I have finished the report. She has finished the lesson.")
        self.assertEqual(out["grammar_accuracy"],3)
        self.assertEqual(post.call_count,2)
        self.assertIn("complete affected original clause or sentence",post.call_args.kwargs["json"]["messages"][0]["content"])
if __name__=="__main__":unittest.main()
