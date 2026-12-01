"""Review-only deterministic rendering; model scoring remains unchanged."""
import copy,json,unittest
from unittest.mock import Mock,patch
from test_grammar_pilot import app

class ReconstructedFeedback(unittest.TestCase):
    def setUp(self):
        for name,value in (("AI_TOKEN","test"),("COMPACT_GRAMMAR_SUMMARY_EXPERIMENT",True),("GRAMMAR_RECONSTRUCTED_FEEDBACK_EXPERIMENT",True)):
            p=patch.object(app,name,value);p.start();self.addCleanup(p.stop)
    def answer(self,text):
        card=app.GRAMMAR_CATALOG["A2-05"]["items"]["W1"]
        return app.CurriculumAnswer(lesson_id="A2-05",item_id="W1",prompt=card["prompt"],response=text)
    def raw(self,**changes):
        return dict(task_relevance="partial",task_fulfilment=2,grammar_accuracy=3,target_control=2,naturalness=3,issues=[],improved_version="") | changes
    def issue(self,q,c):
        return dict(quote=q,correction=c,explanation="Проверь указанную форму.",rule="Verb form",severity="major")
    def reply(self,r):
        m=Mock();m.json.return_value={"message":{"content":json.dumps(r)}};return m
    @patch.object(app.requests,"post")
    def test_exact_original_no_errors_and_scores(self,p):
        raw=self.raw();p.return_value=self.reply(raw);original="I have not finished yet."
        out=app.evaluate_curriculum(self.answer(original),"test")
        self.assertEqual(out["improved_version"],original)
        for k in ("task_fulfilment","grammar_accuracy","target_control","naturalness","task_relevance","issues"):self.assertEqual(out[k],raw[k])
        self.assertIn("недостающие",out["next_step"])
        p.assert_called_once()
    @patch.object(app.requests,"post")
    def test_only_exact_nonoverlapping_replacements(self,p):
        raw=self.raw(issues=[self.issue("has finished","have finished"),self.issue("has seen","have seen")],improved_version="Invented facts.")
        p.return_value=self.reply(raw)
        out=app.evaluate_curriculum(self.answer("I has finished. I has seen it."),"test")
        self.assertEqual(out["improved_version"],"I have finished. I have seen it.")
        self.assertEqual(out["issues"],raw["issues"])
        self.assertEqual(out["target_control"],raw["target_control"])
    @patch.object(app.requests,"post")
    def test_ambiguous_overlapping_fake_and_missing_fail_closed(self,p):
        for raw in [self.raw(issues=[self.issue("has","have")]),self.raw(issues=[self.issue("I has finished","I have finished"),self.issue("has finished","have finished")]),self.raw(issues=[self.issue("missing words","new words")]),{k:v for k,v in self.raw().items() if k!="improved_version"},self.raw(improved_version=7),self.raw(issues=[{**self.issue("has finished","have finished"),"explanation":""}])]:
            with self.subTest(raw=raw):
                p.reset_mock();p.return_value=self.reply(raw)
                with self.assertRaises(app.HTTPException) as e:app.evaluate_curriculum(self.answer("I has finished. She has seen it."),"test")
                self.assertEqual(e.exception.status_code,502);self.assertEqual(p.call_count,2)
    @patch.object(app.requests,"post")
    def test_irrelevant_example_optional_not_grade_bypass(self,p):
        raw=self.raw(task_relevance="none",task_fulfilment=0)
        p.return_value=self.reply(raw)
        out=app.evaluate_curriculum(self.answer("Water freezes."),"test")
        self.assertEqual(out["improved_version"],"")
        self.assertEqual(out["task_fulfilment"],0)
        self.assertEqual(out["task_relevance"],"none")
        self.assertEqual(out["grammar_accuracy"],raw["grammar_accuracy"])
        self.assertEqual(out["issues"],raw["issues"])
        p.assert_called_once()
        p.return_value=self.reply({**raw,"improved_version":"I have studied English for two years."})
        out=app.evaluate_curriculum(self.answer("Water freezes."),"test")
        self.assertEqual(out["improved_version"],"I have studied English for two years.")
        self.assertEqual(out["task_fulfilment"],0)
    @patch.object(app.requests,"post")
    def test_empty_example_cannot_hide_invalid_assessment(self,p):
        raw=self.raw(task_relevance="none",task_fulfilment=0)
        for bad in [{k:v for k,v in raw.items() if k!="improved_version"}, {**raw,"improved_version":" "}, {**raw,"grammar_accuracy":6}, {**raw,"issues":[self.issue("unquoted","fixed")]}, {**raw,"issues":[{**self.issue("Water freezes.","Water can freeze."),"explanation":""}]}]:
            p.reset_mock();p.return_value=self.reply(bad)
            with self.assertRaises(app.HTTPException) as e:app.evaluate_curriculum(self.answer("Water freezes."),"test")
            self.assertEqual(e.exception.status_code,502)
            self.assertEqual(p.call_count,2)
        p.reset_mock();p.return_value=self.reply(raw)
        with patch.object(app,"GRAMMAR_RECONSTRUCTED_FEEDBACK_EXPERIMENT",False):
            with self.assertRaises(app.HTTPException) as e:app.evaluate_curriculum(self.answer("Water freezes."),"test")
            self.assertEqual(e.exception.status_code,502)
    @patch.object(app.requests,"post")
    def test_task_fulfilment_prompt_preserves_model_score(self,p):
        card=app.GRAMMAR_CATALOG["A1-05"]["items"]["E5"]
        answer=app.CurriculumAnswer(lesson_id="A1-05",item_id="E5",prompt=card["prompt"],response="My cousin cycles on Sundays.")
        raw=self.raw(task_relevance="complete",task_fulfilment=3,grammar_accuracy=5,target_control=5,naturalness=5)
        p.return_value=self.reply(raw)
        out=app.evaluate_curriculum(answer,"test")
        prompt=p.call_args.kwargs["json"]["messages"][0]["content"]
        self.assertIn("5=all explicit requirements satisfied",prompt)
        self.assertIn("one sentence needs only one sentence",prompt)
        self.assertEqual(out["task_fulfilment"],3)
        self.assertEqual(out["target_control"],5)
    @patch.object(app.requests,"post")
    def test_missing_rule_retries_without_weakening_validation(self,p):
        good=self.raw(issues=[self.issue("has finished","have finished")])
        bad=copy.deepcopy(good)
        bad["issues"][0]["rule"]=""
        p.side_effect=[self.reply(bad),self.reply(good)]
        out=app.evaluate_curriculum(self.answer("I has finished."),"test")
        self.assertEqual(out["issues"],good["issues"])
        self.assertEqual(p.call_count,2)
        self.assertIn("Name the grammar rule",p.call_args.kwargs["json"]["messages"][0]["content"])
    @patch.object(app.requests,"post")
    def test_off_switch(self,p):
        p.return_value=self.reply(self.raw())
        with patch.object(app,"GRAMMAR_RECONSTRUCTED_FEEDBACK_EXPERIMENT",False):
            with self.assertRaises(app.HTTPException) as e:app.evaluate_curriculum(self.answer("I have studied."),"test")
            self.assertEqual(e.exception.status_code,502)
if __name__=="__main__":unittest.main()
