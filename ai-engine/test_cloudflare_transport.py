import json
import os
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest.mock import patch, MagicMock

import cloudflare_transport as cf

class CloudTransportTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.ledger = str(Path(self.temp.name) / "quota.sqlite")
        self.env = patch.dict(os.environ, {"SB_CF_ACCOUNT_ID":"a"*32,
            "SB_CF_API_TOKEN":"test-token", "SB_CF_FREE_PLAN_CONFIRMED":"yes",
            "SB_CF_QUOTA_DB":self.ledger})
        self.env.start()
        session = cf.qualification_session()
        session.__enter__()
        self.addCleanup(session.__exit__, None, None, None)
        self.addCleanup(self.env.stop)
        self.payload = {"messages":[{"role":"user","content":"Synthetic"}],
            "format":{"type":"object"},"options":{"temperature":0,"num_predict":900}}

    @patch.object(cf.requests,"Session")
    def test_unapproved_context_never_calls_provider(self,mocked):
        marker=cf._QUALIFICATION.set(False)
        try:
            with self.assertRaises(cf.CloudUnavailable):
                cf.infer(self.payload,10)
            mocked.assert_not_called()
        finally:
            cf._QUALIFICATION.reset(marker)

    def test_request_mapping(self):
        body = cf.make_request(self.payload)
        self.assertEqual(body["response_format"]["json_schema"], self.payload["format"])
        self.assertEqual(body["max_tokens"],900)
        self.assertIs(body["stream"],False)
        self.assertNotIn("keep_alive",body)
        self.assertGreater(cf.reservation(body),0)

    def test_free_plan_opt_in(self):
        with patch.dict(os.environ, {"SB_CF_FREE_PLAN_CONFIRMED":"no"}):
            with self.assertRaises(cf.CloudUnavailable):
                cf.config()

    def test_bad_path_or_id(self):
        for key,value in [("SB_CF_QUOTA_DB","relative.db"),("SB_CF_ACCOUNT_ID","../evil")]:
            with patch.dict(os.environ,{key:value}):
                with self.assertRaises(cf.CloudUnavailable):
                    cf.config()

    def test_daily_cap_and_rollover(self):
        cf.reserve(self.ledger,8999,"2026-11-30")
        with self.assertRaises(cf.CloudQuota):
            cf.reserve(self.ledger,2,"2026-11-30")
        cf.reserve(self.ledger,1,"2026-11-30")
        cf.reserve(self.ledger,9000,"2026-12-01")

    def test_parallel_reservations_cannot_overrun(self):
        def attempt(_):
            try:
                cf.reserve(self.ledger,3000,"2026-11-30")
                return True
            except cf.CloudQuota:
                return False
        with ThreadPoolExecutor(max_workers=5) as pool:
            self.assertEqual(sum(pool.map(attempt,range(5))),3)

    def test_missing_ledger_directory(self):
        with self.assertRaises(cf.CloudUnavailable):
            cf.reserve(str(Path(self.temp.name)/"missing"/"q.db"),1)

    def test_output_cap_and_request_size(self):
        for bad in [True,0,2001]:
            with self.assertRaises(ValueError):
                cf.make_request({**self.payload,"options":{"num_predict":bad}})
        body=cf.make_request(self.payload)
        body["messages"]=[{"role":"user","content":"x"*64001}]
        with self.assertRaises(cf.CloudUnavailable):
            cf.reservation(body)

    def mocked_session(self, mocked, status, envelope):
        session=mocked.return_value.__enter__.return_value
        session.post.return_value.status_code=status
        session.post.return_value.json.return_value=envelope
        return session

    @patch.object(cf.requests,"Session")
    def test_valid_reply_no_redirects_no_proxy(self,mocked):
        session=self.mocked_session(mocked,200,{"success":True,"result":{"response":{"score":4}}})
        result=cf.infer(self.payload,100)
        self.assertEqual(json.loads(result["message"]["content"]),{"score":4})
        self.assertIs(session.trust_env,False)
        call=session.post.call_args
        self.assertEqual(call.args[0],"https://api.cloudflare.com/client/v4/accounts/"+ "a"*32+"/ai/run/"+cf.MODEL)
        self.assertIs(call.kwargs["allow_redirects"],False)
        self.assertEqual(call.kwargs["timeout"],60)
        self.assertEqual(call.kwargs["headers"]["Authorization"],"Bearer test-token")

    @patch.object(cf.requests,"Session")
    def test_error_no_body_leak_and_no_retry(self,mocked):
        for status in (301,401,403,429,500):
            session=self.mocked_session(mocked,status,{"secret":"never expose"})
            session.post.reset_mock()
            with self.assertRaises(cf.CloudUnavailable) as err:
                cf.infer(self.payload,12)
            self.assertNotIn("never expose",str(err.exception))
            self.assertEqual(session.post.call_count,1)

    @patch.object(cf.requests,"Session")
    def test_invalid_result(self,mocked):
        self.mocked_session(mocked,200,{"success":True,"result":{"response":[]}})
        with self.assertRaises(ValueError):
            cf.infer(self.payload,10)

    @patch.object(cf,"infer")
    def test_probe_never_claims_unverified_ready(self,infer):
        for value,expected in [('{"ready":true}',True),('{"ready":false}',False),('{"ready":1}',False),('invalid',False)]:
            infer.return_value={"message":{"content":value}}
            self.assertEqual(cf.probe(),expected)

    @patch.object(cf.requests,"Session")
    def test_documented_provider_errors_have_safe_distinct_codes(self,mocked):
        for status,internal,expected in [(401,999999,"AUTHENTICATION_FAILED"),
                (403,5035,"PAID_PLAN_REQUIRED"),(403,3023,"ACCOUNT_BLOCKED"),
                (403,5018,"MODEL_ACCESS_DENIED"),(400,5007,"MODEL_NOT_FOUND"),
                (429,3036,"PROVIDER_DAILY_LIMIT"),(429,3040,"PROVIDER_BUSY"),
                (503,999999,"PROVIDER_SERVER_ERROR")]:
            session=self.mocked_session(mocked,status,{"errors":[{"code":internal,"message":"private response"}]})
            session.post.reset_mock()
            self.assertEqual(cf.probe_status(),expected)
            self.assertEqual(session.post.call_count,1)

    @patch.object(cf,"infer")
    def test_probe_logs_fixed_status_only(self,infer):
        infer.side_effect=cf.CloudProviderRejected("secret-looking-upstream-content")
        with self.assertLogs("speakbase.cloud",level="WARNING") as logs:
            self.assertFalse(cf.probe())
        self.assertIn("TRANSPORT_UNAVAILABLE",logs.output[0])
        self.assertNotIn("secret-looking-upstream-content",logs.output[0])
        infer.assert_called_once()

    @patch.object(cf.requests,"Session")
    def test_malformed_provider_error_never_exposes_body(self,mocked):
        for envelope in (None,{"errors":[{"code":[]}]},{"errors":"raw private text"}):
            self.mocked_session(mocked,403,envelope)
            self.assertEqual(cf.probe_status(),"ACCESS_DENIED")

if __name__=="__main__":
    unittest.main()
