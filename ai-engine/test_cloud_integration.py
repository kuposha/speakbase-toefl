"""Offline transport wiring checks. No cloud requests."""
import json
import unittest
from unittest.mock import patch
from fastapi import HTTPException
import app
import cloudflare_transport as cf

class CloudIntegration(unittest.TestCase):
    def setUp(self):
        for key,value in [("AI_BACKEND","cloudflare-qualification"),("LANGUAGE_MODEL",cf.MODEL)]:
            p=patch.object(app,key,value);p.start();self.addCleanup(p.stop)
        self.payload={"messages":[{"role":"system","content":"Synthetic"}],"format":{"type":"object"},"options":{"num_predict":900}}

    @patch.object(cf,"infer")
    def test_existing_validator_used_and_no_local_fallback(self,infer):
        infer.return_value={"message":{"content":'{"score":4}'}}
        seen=[]
        with patch.object(app.requests,"post") as local:
            result=app.structured_assessment(self.payload,seen.append)
            local.assert_not_called()
        self.assertEqual(result,{"score":4})
        self.assertEqual(seen,[result])

    @patch.object(cf,"infer")
    def test_invalid_assessment_rejected(self,infer):
        infer.return_value={"message":{"content":'{"score":99}'}}
        def validator(data):
            if data["score"] > 5: raise ValueError("Invalid score")
        with self.assertRaises(HTTPException) as e:
            app.structured_assessment(self.payload,validator)
        self.assertEqual(e.exception.status_code,502)
        self.assertEqual(infer.call_count,2)

    @patch.object(cf,"infer")
    def test_quota_and_outage_do_not_retry(self,infer):
        for error,status in [(cf.CloudQuota("quota"),429),(cf.CloudUnavailable("offline"),503)]:
            infer.reset_mock()
            infer.side_effect=error
            with self.assertRaises(HTTPException) as e:
                app.structured_assessment(self.payload,lambda x:None)
            self.assertEqual(e.exception.status_code,status)
            infer.assert_called_once()

    @patch.object(app,"require_token")
    @patch.object(cf,"probe")
    def test_health_is_real_probe_and_identifies_provider(self,probe,auth):
        for ready in (True,False):
            probe.return_value=ready
            result=app.health("synthetic-token")
            self.assertIs(result["language_model_ready"],ready)
            self.assertIs(result["language_backend_available"],ready)
            self.assertIs(result["ollama_available"],False)
            self.assertEqual(result["language_model"],cf.MODEL)
        self.assertEqual(probe.call_count,2)
