"""Curriculum contract tests use synthetic model output. No inference."""
import json
import unittest
from unittest.mock import Mock, patch
from test_grammar_pilot import app


class CurriculumContract(unittest.TestCase):
    def setUp(self):
        self.auth = patch.object(app, "AI_TOKEN", "test")
        self.auth.start()
        self.addCleanup(self.auth.stop)

    def answer(self, lesson, key, text="I study every day."):
        item = app.GRAMMAR_CATALOG[lesson]["items"][key]
        return app.CurriculumAnswer(lesson_id=lesson, item_id=key, prompt=item["prompt"], source=item.get("source",""), response=text)

    def result(self):
        return dict(task_relevance="complete", task_fulfilment=5, grammar_accuracy=5, naturalness=5, target_control=5,
                    strengths=[], issues=[], overall_feedback="Задание выполнено.",
                    improved_version="I study every day.", next_step="Повтори правило.")

    def serve(self, data):
        mock = Mock()
        mock.json.return_value = {"message": {"content": json.dumps(data)}}
        return mock

    @patch.object(app.requests, "post")
    def test_all_curriculum_routes(self, post):
        post.return_value = self.serve(self.result())
        for lesson, entry in app.GRAMMAR_CATALOG.items():
            for key, item in entry["items"].items():
                with self.subTest(lesson=lesson, key=key):
                    result = app.evaluate_curriculum(self.answer(lesson, key), "test")
                    self.assertEqual((result["lesson_id"], result["item_id"]), (lesson, key))
                    messages = post.call_args.kwargs["json"]["messages"]
                    for text in [lesson[:2], entry["title"], *item["rubric"]]:
                        self.assertIn(text, messages[0]["content"])
                    data = json.loads(messages[1]["content"])
                    self.assertEqual(data["task"], item["prompt"])
                    self.assertEqual(data["source"], item.get("source", ""))
                    self.assertEqual(data["learner_response"], "I study every day.")
                    self.assertLessEqual(len(messages[0]["content"]), 5000)
        self.assertEqual(post.call_count, 378)

    @patch.object(app.requests, "post")
    def test_teacher_gloss_clarifies_other_person_without_scoring(self, post):
        task = self.answer("A1-05", "E5", "My aunt cooks on Fridays.")
        gloss = app.grammar_task_gloss(task.lesson_id, task.item_id, task.prompt)
        self.assertIn("person other than yourself", gloss)
        self.assertIn("relative, friend", gloss)
        self.assertFalse(app.grammar_task_gloss(task.lesson_id, task.item_id, "Different instruction"))
        self.assertFalse(app.grammar_task_gloss("A1-05", "I8", task.prompt))
        for answer, score in (("My aunt cooks on Fridays.", 5),
                              ("My aunt cook on Fridays.", 2),
                              ("I cook on Fridays.", 0)):
            task.response = answer
            model_result = {**self.result(), "improved_version":answer,
                            "task_relevance":"complete" if score else "none",
                            "task_fulfilment":score, "target_control":score}
            post.return_value = self.serve(model_result)
            result = app.evaluate_curriculum(task, "test")
            self.assertEqual(result["task_fulfilment"], score)
            self.assertEqual(result["target_control"], score)
            messages = post.call_args.kwargs["json"]["messages"]
            self.assertIn(gloss, messages[0]["content"])
            self.assertIn(task.prompt, messages[1]["content"])
            self.assertIn(gloss, messages[1]["content"])
        self.assertEqual(post.call_count, 3)

    @patch.object(app.requests, "post")
    def test_relevance_gate_preserves_language_grade(self, post):
        payload = self.answer("A1-05", "E5", "Water freezes at zero degrees.")
        post.return_value = self.serve({**self.result(), "task_relevance": "none",
                                        "task_fulfilment": 1, "target_control": 3,
                                        "improved_version": payload.response})
        result = app.evaluate_curriculum(payload, "test")
        self.assertEqual(result["task_fulfilment"], 0)
        self.assertEqual(result["grammar_accuracy"], 5)
        self.assertEqual(result["issues"], [])
        self.assertEqual(result["task_relevance"], "none")
        post.return_value = self.serve({**self.result(), "task_relevance": "partial", "task_fulfilment": 2})
        self.assertEqual(app.evaluate_curriculum(self.answer("A1-05", "E5"), "test")["task_fulfilment"], 2)

    @patch.object(app.requests, "post")
    def test_invalid_feedback(self, post):
        payload = self.answer("A1-05", "E5")
        issue = dict(quote="study", explanation="Нарушено согласование.", rule="Согласование", correction="studies", severity="major")
        for update in [dict(target_control=True), dict(task_relevance="unknown"), dict(task_fulfilment=0), dict(next_step=""), dict(overall_feedback="Good"),
                       dict(issues=[dict(issue, quote="studiez")]), dict(issues=[dict(issue, severity="high")])]:
            post.return_value = self.serve({**self.result(), **update})
            with self.assertRaises(app.HTTPException) as error:
                app.evaluate_curriculum(payload, "test")
            self.assertEqual(error.exception.status_code, 502)

    @patch.object(app.requests, "post")
    def test_unchanged_correction_requires_new_assessment(self, post):
        answer = "For several months they have been saving money."
        payload = self.answer("B1-01", "W1", answer)
        incorrect = {**self.result(), "grammar_accuracy":4,
                     "issues":[dict(quote=answer, correction=answer,
                                    explanation="Предложение правильное.", rule="for + период", severity="minor")]}
        post.side_effect = [self.serve(incorrect), self.serve({**self.result(), "improved_version":answer})]
        result = app.evaluate_curriculum(payload, "test")
        self.assertEqual(result["issues"], [])
        self.assertEqual(post.call_count, 2)
        self.assertIn("unchanged corrections belong", post.call_args.kwargs["json"]["messages"][0]["content"])

    @patch.object(app.requests, "post")
    def test_optional_subject_replacement_is_not_an_error(self, post):
        answer = "Our coach cycles to work."
        payload = self.answer("A1-05", "E5", answer)
        wrong = {**self.result(), "task_relevance":"partial", "task_fulfilment":2,
                 "grammar_accuracy":4, "issues":[dict(quote="Our coach", correction="He",
                 explanation="Хотя грамматически верно, лучше использовать местоимение.", rule="Present Simple", severity="minor")]}
        correct = {**self.result(), "improved_version":answer}
        post.side_effect = [self.serve(wrong), self.serve(correct)]
        result = app.evaluate_curriculum(payload, "test")
        self.assertEqual(result["issues"], [])
        self.assertEqual(result["task_fulfilment"], 5)
        self.assertEqual(post.call_count, 2)
        self.assertIn("acceptable English, not a mistake", post.call_args.kwargs["json"]["messages"][0]["content"])
        self.assertIn("possessive determiner", post.call_args.kwargs["json"]["messages"][0]["content"])

    @patch.object(app.requests, "post")
    def test_persistent_unchanged_correction_fails_closed(self, post):
        answer = "They have been saving money."
        payload = self.answer("B1-01", "W1", answer)
        post.return_value = self.serve({**self.result(), "grammar_accuracy":4,
            "issues":[dict(quote=answer, correction=answer, explanation="Правильно.", rule="Perfect Continuous", severity="minor")]})
        with self.assertRaises(app.HTTPException) as e:
            app.evaluate_curriculum(payload, "test")
        self.assertEqual(e.exception.status_code,502)
        self.assertEqual(post.call_count,2)

    @patch.object(app.requests, "post")
    def test_unavailable_or_wrong_item(self, post):
        payload = self.answer("B2-05", "W1")
        post.side_effect = app.requests.ConnectionError("offline")
        with self.assertRaises(app.HTTPException) as error:
            app.evaluate_curriculum(payload, "test")
        self.assertEqual(error.exception.status_code, 503)
        payload.prompt = "Previous edition"
        with self.assertRaises(app.HTTPException) as error:
            app.evaluate_curriculum(payload, "test")
        self.assertEqual(error.exception.status_code, 422)
        self.assertEqual(post.call_count, 1)

    @patch.object(app.requests, "post")
    @patch.object(app, "assess")
    @patch.object(app, "load_audio")
    def test_grammar_interview_uses_only_reliable_transcript(self, load, assess, post):
        import asyncio
        from io import BytesIO
        from starlette.datastructures import UploadFile
        lesson = "C1-12"
        prompt = app.GRAMMAR_CATALOG[lesson]["items"]["interview"]["prompt"]
        def run():
            audio = UploadFile(file=BytesIO(b"synthetic fixture"), filename="test.wav")
            return asyncio.run(app.evaluate_speaking(audio, "interview", prompt, "", lesson, "test"))
        assess.return_value = {"reliable": False, "transcript": ""}
        self.assertIsNone(run()["practice_estimate"])
        post.assert_not_called()
        assess.return_value = {"reliable": True, "transcript": "I remembered to call."}
        post.return_value = self.serve(self.result())
        result = run()
        self.assertEqual(result["grammar"]["item_id"], "interview")
        self.assertEqual(result["transcript"], "I remembered to call.")
        post.assert_called_once()

    @patch.object(app.requests, "post")
    def test_present_perfect_gloss_and_underlining_not_a_language_error(self, post):
        answer = "Have you ever __taken__ a course? Yes, I have."
        payload = self.answer("A2-05", "W1", answer)
        wrong = {**self.result(), "grammar_accuracy":4,
                 "issues":[dict(quote="__taken__", correction="taken",
                 explanation="Убери подчёркивание.", rule="V3", severity="minor")]}
        correct = {**self.result(), "task_relevance":"partial", "task_fulfilment":2,
                   "target_control":3,"improved_version":answer}
        post.side_effect=[self.serve(wrong),self.serve(correct)]
        result=app.evaluate_curriculum(payload,"test")
        self.assertEqual(result["task_fulfilment"],2)
        self.assertEqual(result["issues"],[])
        self.assertEqual(post.call_count,2)
        messages=post.call_args.kwargs["json"]["messages"]
        self.assertIn("count as two separate sentences",messages[0]["content"])
        self.assertIn("double underscores",messages[1]["content"])

    @patch.object(app.requests, "post")
    def test_curriculum_prompt_keeps_rubric_without_other_lesson_examples(self, post):
        payload = self.answer("A2-05", "W1", "Have you ever __taken__ a course? Yes, I have.")
        post.return_value = self.serve({**self.result(), "improved_version":payload.response,
                                       "task_relevance":"partial", "task_fulfilment":2})
        self.assertEqual(app.evaluate_curriculum(payload,"test")["task_fulfilment"],2)
        req=post.call_args.kwargs["json"]
        system=req["messages"][0]["content"]
        self.assertNotIn("Our teacher walks to work",system)
        self.assertNotIn("For several months they",system)
        self.assertIn("count as two separate sentences",system)
        self.assertEqual(json.loads(req["messages"][1]["content"])["learner_response"],payload.response)
        self.assertEqual(req["options"]["num_predict"],1100)
        self.assertLess(len(system),3000)



    @patch.object(app.requests, "post")
    def test_language_only_repair_preserves_grades_and_evidence(self, post):
        answer = "I has __finished__ my homework."
        payload = self.answer("A2-05", "W1", answer)
        issue = dict(quote="I has", correction="I have", explanation="Согласование с I.",
                     rule="have/has", severity="major")
        initial = {**self.result(), "task_relevance":"partial", "task_fulfilment":2,
                   "target_control":3, "grammar_accuracy":3, "naturalness":3,
                   "issues":[issue], "overall_feedback":"Some requirements are missing.",
                   "strengths":["The participle is correct."], "next_step":"Повтори have/has.",
                   "improved_version":"I have __finished__ my homework."}
        post.side_effect=[self.serve(initial),self.serve({"f1":"Не все требования выполнены.","f2":"Причастие верное."})]
        actual=app.evaluate_curriculum(payload,"test")
        for field in ("task_fulfilment","target_control","grammar_accuracy","naturalness",
                      "issues","improved_version","next_step","task_relevance"):
            self.assertEqual(actual[field],initial[field])
        self.assertEqual(actual["overall_feedback"],"Не все требования выполнены.")
        self.assertEqual(actual["strengths"],["Причастие верное."])
        request=post.call_args.kwargs["json"]
        self.assertEqual(set(request["format"]["required"]),{"f1","f2"})
        self.assertEqual(json.loads(request["messages"][1]["content"]),
                         {"f1":initial["overall_feedback"],"f2":initial["strengths"][0]})
        self.assertNotIn(answer,request["messages"][1]["content"])
        self.assertEqual(request["options"]["num_predict"],650)
        self.assertEqual(post.call_count,2)

    @patch.object(app.requests, "post")
    def test_language_repair_refuses_tampered_or_non_russian_result(self,post):
        payload=self.answer("A2-05","W1")
        initial={**self.result(),"overall_feedback":"A valid sentence."}
        for bad in ({"f1":"Valid."},{"f1":"Верно.","task_fulfilment":0},{"f2":"Верно."}):
            post.side_effect=[self.serve(initial),self.serve(bad)]
            with self.assertRaises(app.HTTPException) as error:
                app.evaluate_curriculum(payload,"test")
            self.assertEqual(error.exception.status_code,502)

    @patch.object(app.requests, "post")
    def test_english_issue_explanation_requires_full_reassessment(self,post):
        payload=self.answer("A1-05","E5","My aunt cook.")
        issue=dict(quote="cook", correction="cooks",explanation="Use third person singular.",
                   rule="Present Simple",severity="major")
        initial={**self.result(),"grammar_accuracy":3,"issues":[issue]}
        corrected={**initial,"issues":[{**issue,"explanation":"Нужно окончание -s."}]}
        post.side_effect=[self.serve(initial),self.serve(corrected)]
        self.assertEqual(app.evaluate_curriculum(payload,"test")["issues"],corrected["issues"])
        req=post.call_args.kwargs["json"]
        self.assertIn("task_fulfilment",req["format"]["required"])
        self.assertIn("Russian Cyrillic",req["messages"][0]["content"])
