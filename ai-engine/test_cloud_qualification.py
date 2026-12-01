import io
import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import cloud_qualification as q

class QualificationTests(unittest.TestCase):
    def setUp(self):
        self.ids=["G-A1-05-E5-alternative","G-A2-05-W1-error"]
    def test_all_original_ids_and_fingerprints(self):
        cases=q.original_cases()
        self.assertEqual(len(cases),112)
        self.assertEqual(len({q.fingerprint(row) for row in cases.values()}),112)
        self.assertEqual(set(q.plan(self.ids)),set(self.ids))
    def test_invalid_selection(self):
        for ids in ([],["unknown"],[self.ids[0]]*2,list(q.original_cases())[:7]):
            with self.assertRaises(ValueError):q.plan(ids)
    def test_reject_modified_payload_before_evaluation(self):
        selected=q.plan(self.ids)
        _,path,case,_=selected[self.ids[0]]
        transport=q.transport_for(selected)
        with patch.object(q.app,"evaluate_curriculum") as evaluate:
            with self.assertRaises(ValueError):
                transport(path,"test",{**case["payload"],"response":"personal response"})
            evaluate.assert_not_called()
            transport(path,"test",case["payload"])
            evaluate.assert_called_once()
    def test_reject_local_backend_before_network(self):
        with patch.object(q.app,"AI_BACKEND","ollama"),patch.object(q.cf,"config") as config:
            with self.assertRaises(ValueError):q.execute(self.ids,Path("never-created.jsonl"))
            config.assert_not_called()
    def test_no_overwrite_and_record_provenance(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp); ledger=root/"ledger";ledger.touch()
            out=root/"report.jsonl"
            def fake_run(suite,f,token,transport,only_ids):
                self.assertEqual(only_ids,set(self.ids))
                self.assertTrue(q.cf._QUALIFICATION.get())
                f.write('{"event":"test-only"}\n')
                return 0,{"planned":2,"passed":2,"failed":0,"blocked":0,"not_run":0}
            with patch.object(q.app,"AI_BACKEND","cloudflare-qualification"),patch.object(q.app,"LANGUAGE_MODEL",q.cf.MODEL),patch.object(q.app,"AI_TOKEN","a"*32),patch.dict(os.environ,{"SB_CF_FREE_PLAN_CONFIRMED":"yes","SB_CF_ACCOUNT_ID":"a"*32,"SB_CF_API_TOKEN":"synthetic-only"}),patch.object(q.cf,"config",return_value=("account","secret",str(ledger))),patch.object(q,"run",side_effect=fake_run):
                q.execute(self.ids,out)
                with self.assertRaises(FileExistsError):q.execute(self.ids,out)
            rows=[json.loads(line) for line in out.read_text().splitlines()]
            self.assertFalse(rows[0]["modelRevisionVerified"])
            self.assertFalse(rows[-1]["releaseApproved"])
            self.assertFalse(q.cf._QUALIFICATION.get())

    def test_exact_workflow_selection(self):
        ids=["G-A1-05-E5-alternative","G-A2-05-W1-error","W14-email-model",
             "W16-email-partial","F01-P07-alternative","F01-P07-irrelevant"]
        self.assertEqual(len(q.plan(ids)),6)

    def test_preflight_safe_codes_and_real_configuration(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp); ledger=root/"ledger"; ledger.touch()
            out=root/"report.jsonl"
            env={"SB_CF_FREE_PLAN_CONFIRMED":"yes","SB_CF_ACCOUNT_ID":"a"*32,
                 "SB_CF_API_TOKEN":"synthetic-only","SB_CF_QUOTA_DB":str(ledger)}
            with patch.object(q.app,"AI_BACKEND","cloudflare-qualification"),patch.object(q.app,"LANGUAGE_MODEL",q.cf.MODEL),patch.object(q.app,"AI_TOKEN","a"*32),patch.dict(os.environ,env,clear=True),patch.object(q.cf,"infer") as infer:
                selected,token=q.preflight(self.ids,out)
                self.assertEqual(set(selected),set(self.ids))
                for key,value,code in [
                    ("SB_CF_FREE_PLAN_CONFIRMED","no","FREE_PLAN_NOT_CONFIRMED"),
                    ("SB_CF_ACCOUNT_ID","not-an-account","ACCOUNT_ID_FORMAT"),
                    ("SB_CF_API_TOKEN","","API_TOKEN_MISSING"),
                    ("SB_CF_API_TOKEN"," secret ","API_TOKEN_WHITESPACE"),
                    ("SB_CF_QUOTA_DB","relative-path","QUOTA_CONFIGURATION"),
                    ("SB_CF_QUOTA_DB",str(root/"absent"),"QUOTA_LEDGER_MISSING"),
                ]:
                    with patch.dict(os.environ,{key:value}):
                        with self.assertRaisesRegex(q.PreflightError,"^"+code+"$"):
                            q.preflight(self.ids,out)
                infer.assert_not_called()
                self.assertFalse(out.exists())
