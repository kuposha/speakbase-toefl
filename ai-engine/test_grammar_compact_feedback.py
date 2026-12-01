"""Synthetic compact protocol tests; actual model quality is a separate gate."""
import copy
import json
import unittest
from unittest.mock import Mock, patch
from test_grammar_pilot import app

class CompactFeedbackExperiment(unittest.TestCase):
    def setUp(self):
        for name, value in (("AI_TOKEN","test"),("COMPACT_GRAMMAR_SUMMARY_EXPERIMENT",True)):
            p=patch.object(app,name,value);p.start();self.addCleanup(p.stop)
    def answer(self, lesson="A2-05", key="W1", text="I has finished my homework."):
        card=app.GRAMMAR_CATALOG[lesson]["items"][key]
        return app.CurriculumAnswer(lesson_id=lesson,item_id=key,prompt=card["prompt"],source=card.get("source",""),response=text)
    def raw(self, **kw):
        return dict(task_relevance="partial",task_fulfilment=2,grammar_accuracy=3,target_control=2,naturalness=3,
                    issues=[dict(quote="I has",correction="I have",explanation="С подлежащим I нужна форма have.",rule="have/has",severity="major")],
                    improved_version="I have finished my homework.") | kw
    def reply(self,data):
        r=Mock();r.json.return_value={"message":{"content":json.dumps(data)}};return r

    @patch.object(app.requests,"post")
    def test_exact_scores_and_issue_preserved(self,post):
        raw=self.raw();before=copy.deepcopy(raw);post.return_value=self.reply(raw)
        out=app.evaluate_curriculum(self.answer(),"test")
        for key in raw:
            self.assertEqual(out[key],raw[key])
        self.assertEqual(raw,before)
        self.assertIn("2/5",out["overall_feedback"])
        self.assertIn("have/has",out["next_step"])
        self.assertEqual(out["strengths"],[])
        req=post.call_args.kwargs["json"]
        self.assertEqual(set(req["format"]["required"]),set(raw))
        self.assertNotIn("overall_feedback",req["format"]["properties"])
        self.assertNotIn("Russian overall_feedback",req["messages"][0]["content"])
        self.assertIn("Russian Cyrillic",req["messages"][0]["content"])
        self.assertEqual(req["options"]["num_predict"],1100)
        self.assertEqual(out["rubric_version"],"grammar-curriculum-1")

    @patch.object(app.requests,"post")
    def test_all_378_routes_retain_exact_task_rubric_and_full_public_schema(self,post):
        raw=self.raw(task_relevance="complete",task_fulfilment=5,grammar_accuracy=4,target_control=5,naturalness=4,issues=[],improved_version="I study every day.")
        post.return_value=self.reply(raw)
        for lesson,entry in app.GRAMMAR_CATALOG.items():
            for key,card in entry["items"].items():
                with self.subTest(lesson=lesson,key=key):
                    out=app.evaluate_curriculum(self.answer(lesson,key,"I study every day."),"test")
                    self.assertEqual(out["target_control"],5)
                    self.assertEqual(out["task_fulfilment"],5)
                    self.assertEqual(len(out["strengths"]),2)
                    self.assertEqual(out["issues"],[])
                    req=post.call_args.kwargs["json"]
                    self.assertIn(entry["title"],req["messages"][0]["content"])
                    for rule in card["rubric"]:self.assertIn(rule,req["messages"][0]["content"])
                    data=json.loads(req["messages"][1]["content"])
                    self.assertEqual(data["task"],card["prompt"])
                    self.assertEqual(data["source"],card.get("source",""))
                    self.assertEqual(data["learner_response"],"I study every day.")
        self.assertEqual(post.call_count,378)

    @patch.object(app.requests,"post")
    def test_none_relevance_existing_zero_gate_no_false_praise(self,post):
        raw=self.raw(task_relevance="none",task_fulfilment=1,grammar_accuracy=5,target_control=4,naturalness=5,issues=[])
        post.return_value=self.reply(raw)
        result=app.evaluate_curriculum(self.answer(text="Water freezes at zero degrees."),"test")
        self.assertEqual(result["task_fulfilment"],0)
        self.assertEqual(result["grammar_accuracy"],5)
        self.assertEqual(result["target_control"],4)
        self.assertEqual(result["strengths"],[])
        self.assertIn("выполнение задания — 0/5",result["overall_feedback"])
        self.assertIn("условию",result["next_step"])

    @patch.object(app.requests,"post")
    def test_invalid_or_invented_outputs_fail_closed_twice(self,post):
        raw=self.raw(); issue=raw["issues"][0]
        bad=[
            {**raw,"target_control":True},
            {**raw,"task_relevance":"complete","task_fulfilment":0},
            {**raw,"grammar_accuracy":5,"target_control":5,"task_fulfilment":5,"naturalness":5},
            {**raw,"overall_feedback":"Unexpected field"},
            {**raw,"improved_version":""},
            {**raw,"issues":[{**issue,"quote":"Never written"}]},
            {**raw,"issues":[{**issue,"correction":"I has"}]},
            {**raw,"issues":[{**issue,"explanation":"Use have."}]},
            {**raw,"issues":[{**issue,"explanation":"Грамматически верно, но лучше заменить."}]},
        ]
        for data in bad:
            with self.subTest(data=data):
                post.reset_mock();post.return_value=self.reply(data)
                with self.assertRaises(app.HTTPException) as exc:app.evaluate_curriculum(self.answer(),"test")
                self.assertEqual(exc.exception.status_code,502)
                self.assertEqual(post.call_count,2)

    @patch.object(app.requests,"post")
    def test_default_and_legacy_contract_remain_unchanged(self,post):
        raw=self.raw()
        full={**raw,"overall_feedback":"Разбор.","strengths":[],"next_step":"Повтори правило."}
        with patch.object(app,"COMPACT_GRAMMAR_SUMMARY_EXPERIMENT",False):
            post.return_value=self.reply(full)
            out=app.evaluate_curriculum(self.answer(),"test")
            self.assertEqual(out["overall_feedback"],full["overall_feedback"])
            self.assertIn("overall_feedback",post.call_args.kwargs["json"]["format"]["required"])
        pilot={k:v for k,v in full.items() if k not in ("task_relevance","target_control")}
        pilot["present_simple_control"]=2
        pilot["issues"]=[{k:v for k,v in raw["issues"][0].items() if k!="severity"}]
        post.return_value=self.reply(pilot)
        payload=app.GrammarReviewPayload(lesson_id="A1-05",topic="Present Simple",task_type="guided_production",prompt="Write a sentence.",response="I has finished my homework.")
        out=app.assess_grammar_response(payload)
        self.assertEqual(out["overall_feedback"],full["overall_feedback"])
        self.assertIn("overall_feedback",post.call_args.kwargs["json"]["format"]["required"])

    @patch.object(app.requests,"post")
    def test_no_retry_on_transport_failure(self,post):
        post.side_effect=app.requests.ConnectionError("unavailable")
        with self.assertRaises(app.HTTPException) as exc:app.evaluate_curriculum(self.answer(),"test")
        self.assertEqual(exc.exception.status_code,503);post.assert_called_once()

if __name__=="__main__":unittest.main()
