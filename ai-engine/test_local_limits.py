"""Local resource contracts; no model, hardware access or network."""
import os
import unittest
from unittest.mock import patch
from test_grammar_pilot import app

class LocalResourceContracts(unittest.TestCase):
    def test_keep_alive_is_bounded(self):
        for value in ("0", "30", "300"):
            with patch.dict(os.environ, {"SB_AI_KEEP_ALIVE_SECONDS":value}):
                self.assertEqual(app.model_keep_alive_seconds(), int(value))
        for value in ("-1", "301", "bad", "5m"):
            with patch.dict(os.environ, {"SB_AI_KEEP_ALIVE_SECONDS":value}):
                with self.assertRaises(RuntimeError):
                    app.model_keep_alive_seconds()

    def test_no_concurrent_heavy_speech_and_language(self):
        self.assertIs(app.SPEECH_SLOT,app.LANGUAGE_SLOT)
        self.assertTrue(app.SPEECH_SLOT.acquire(blocking=False))
        try:
            self.assertFalse(app.LANGUAGE_SLOT.acquire(blocking=False))
        finally:
            app.SPEECH_SLOT.release()
        self.assertTrue(app.LANGUAGE_SLOT.acquire(blocking=False))
        try:
            self.assertFalse(app.SPEECH_SLOT.acquire(blocking=False))
        finally:
            app.LANGUAGE_SLOT.release()


    def test_inference_metrics_only_numeric_allowlist(self):
        data = {"total_duration": 2000000000, "eval_count": 50,
                "load_duration": -1, "prompt_eval_count": True,
                "eval_duration": "private text", "message": {"content":"private"},
                "prompt_eval_duration": 10**15}
        self.assertEqual(app.inference_metrics(data),{"total_duration":2000000000,"eval_count":50})
