import json
import tempfile
import unittest
from pathlib import Path
import cloud_evidence_audit as audit
import cloud_qualification as q

class EvidenceAuditTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory();self.addCleanup(tmp.cleanup)
        self.root=Path(tmp.name)
        self.key="G-A1-05-E5-alternative"
        self.row=q.original_cases()[self.key]
    def report(self,name,status="pass",modify=None):
        skill,_,case,_=self.row
        rows=[{"event":"cloud_qualification","provider":"cloudflare-workers-ai","model":q.cf.MODEL,
               "qualificationFingerprint":q.qualification_fingerprint(),"modelRevisionVerified":False,
               "syntheticOnly":True,"fingerprints":{self.key:q.fingerprint(self.row)}},
              {"event":"start","suite":"all","planned":1,"syntheticOnly":True,"humanReviewRequired":True},
              {"event":"health","ready":True,"language_model":q.cf.MODEL},
              {"event":"case","skill":skill,"id":self.key,"status":status,"input":case["payload"].copy(),
               "expectation":case["expectation"],"result":{"lesson_id":"A1-05","item_id":"E5","model":q.cf.MODEL,
                   "task_fulfilment":4 if status=="pass" else 1,"target_control":4,"issues":[]}},
              {"event":"summary","planned":1,"passed":int(status=="pass"),"failed":int(status=="fail"),
               "blocked":int(status=="blocked"),"not_run":0,"humanReviewRequired":True,"releaseApproved":False}]
        if modify:modify(rows)
        path=self.root/name
        path.write_text("\n".join(json.dumps(row) for row in rows),encoding="utf-8")
        return path
    def test_partial_is_not_approval(self):
        result=audit.audit([self.report("one")])
        self.assertEqual(result["passed"],1)
        self.assertEqual(len(result["missing"]),111)
        self.assertFalse(result["machineChecksComplete"])
        self.assertFalse(result["releaseApproved"])
    def test_failed_case_can_be_retested_without_erasing_history(self):
        result=audit.audit([self.report("one","fail"),self.report("two")])
        self.assertEqual(result["passed"],1)
        self.assertEqual(result["retested"],1)
    def test_repeated_pass_rejected(self):
        with self.assertRaises(ValueError):
            audit.audit([self.report("one"),self.report("two")])
    def test_wrong_score_or_model_or_input_rejected(self):
        for name,change in [("score",lambda r:r[3]["result"].update(task_fulfilment=0)),
                            ("model",lambda r:r[3]["result"].update(model="other")),
                            ("input",lambda r:r[3]["input"].update(response="other")),
                            ("fingerprint",lambda r:r[0].update(qualificationFingerprint="other")),
                            ("count",lambda r:r[-1].update(passed=112)),
                            ("approval",lambda r:r[-1].update(releaseApproved=True))]:
            with self.subTest(name=name),self.assertRaises(ValueError):
                audit.audit([self.report(name,modify=change)])
