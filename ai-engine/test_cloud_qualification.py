import io
import json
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
            with patch.object(q.app,"AI_BACKEND","cloudflare-qualification"),patch.object(q.app,"LANGUAGE_MODEL",q.cf.MODEL),patch.object(q.app,"AI_TOKEN","a"*32),patch.object(q.cf,"config",return_value=("account","secret",str(ledger))),patch.object(q,"run",side_effect=fake_run):
                q.execute(self.ids,out)
                with self.assertRaises(FileExistsError):q.execute(self.ids,out)
            rows=[json.loads(line) for line in out.read_text().splitlines()]
            self.assertFalse(rows[0]["modelRevisionVerified"])
            self.assertFalse(rows[-1]["releaseApproved"])
            self.assertFalse(q.cf._QUALIFICATION.get())
