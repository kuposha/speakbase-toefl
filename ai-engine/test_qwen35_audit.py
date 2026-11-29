"""Offline regression for qualification evidence; no model/network."""
import copy
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location('qwen35_audit', Path(__file__).with_name('qa-qwen35-audit.py'))
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)

def synthetic_job(i):
    return ('grammar', '/api/grammar-review/item',
            {'id':f'case-{i}', 'expectation':'correct','payload':{'response':f'Example {i}'}},
            lambda case, result: result.get('valid') is True)

def rows(job, status='pass'):
    skill, _, case, _ = job
    row = {'event':'case','skill':skill,'id':case['id'],'status':status}
    if status == 'blocked':
        row['errorType']='HTTPError'
    else:
        row.update(expectation=case['expectation'],input=case['payload'],result={'valid':status=='pass'})
    return [{'event':'start','suite':skill,'planned':1,'syntheticOnly':True,'humanReviewRequired':True},
            {'event':'health','ready':True,'language_model':audit.MODEL},row,
            {'event':'summary','planned':1,'passed':int(status=='pass'),'failed':int(status=='fail'),
             'blocked':int(status=='blocked'),'not_run':0,'humanReviewRequired':True}]

class QualificationEvidenceTests(unittest.TestCase):
    def test_exact_status_is_recomputed(self):
        job=synthetic_job(1)
        for status in ('pass','fail','blocked'):
            self.assertEqual(audit.inspect_case(rows(job,status),job),status)
        changed=rows(job); changed[2]['result']['valid']=False
        with self.assertRaisesRegex(ValueError,'disagrees'):
            audit.inspect_case(changed,job)

    def test_input_identity_and_summary_tampering(self):
        job=synthetic_job(2)
        for mutate in (
            lambda r:r[2].update(input={'response':'different'}),
            lambda r:r[2].update(expectation='error'),
            lambda r:r[2].update(skill='writing'),
            lambda r:r[3].update(passed=0),
            lambda r:r[1].update(language_model='other'),
            lambda r:r[0].update(syntheticOnly=False),
            lambda r:r.append(copy.deepcopy(r[2])),
        ):
            with self.subTest(mutation=mutate):
                data=rows(job); mutate(data)
                with self.assertRaises(ValueError):
                    audit.inspect_case(data,job)

    def test_full_manifest_and_digest(self):
        original=[synthetic_job(i) for i in range(112)]
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)
            for shard in range(audit.SHARDS):
                folder=root/f'full-{shard}'; folder.mkdir()
                (folder/'model-provenance.json').write_text(json.dumps({'models':[{'name':audit.MODEL,'digest':audit.DIGEST}]}),encoding='utf-8')
                assigned=original[shard::audit.SHARDS]
                (folder/'manifest.tsv').write_text(''.join(j[0]+'\t'+j[2]['id']+'\n' for j in assigned),encoding='utf-8')
                for job in assigned:
                    (folder/(job[2]['id']+'.jsonl')).write_text('\n'.join(json.dumps(r) for r in rows(job))+'\n',encoding='utf-8')
            report=audit.audit(root,original)
            self.assertEqual(report['passed'],112)
            self.assertFalse(report['releaseApproved'])
            self.assertTrue(report['humanReviewRequired'])
            folder=root/'full-0'
            evidence=folder/'case-0.jsonl'; saved=evidence.read_text()
            evidence.write_text('\n'.join(json.dumps(r) for r in rows(original[0],'blocked')),encoding='utf-8')
            self.assertEqual(audit.audit(root,original)['blocked'],1)
            evidence.write_text(saved,encoding='utf-8')
            (folder/'unexpected.jsonl').write_text(saved,encoding='utf-8')
            with self.assertRaisesRegex(ValueError,'case files'):
                audit.audit(root,original)
            (folder/'unexpected.jsonl').unlink()
            (folder/'model-provenance.json').write_text(json.dumps({'models':[{'name':audit.MODEL,'digest':'wrong'}]}),encoding='utf-8')
            with self.assertRaisesRegex(ValueError,'digest mismatch'):
                audit.audit(root,original)

if __name__=='__main__': unittest.main()
