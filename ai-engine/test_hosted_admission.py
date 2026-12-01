"""Real disposable SQLite files, no provider or learner data."""
import sqlite3
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime,timezone,timedelta
from pathlib import Path
from uuid import UUID

import hosted_admission as h

DAY=datetime(2026,12,1,1,tzinfo=timezone.utc)
def uid(n): return str(UUID(int=n))

class HostedAdmissionTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.path=Path(tmp.name)/"budget.db"
        h.initialize_new(self.path)
    def reserve(self,user,request,cost,day=DAY):
        return h.reserve_request(self.path,uid(user),uid(request),cost,now=day)
    def denied(self,code,fn,*args,**kwargs):
        with self.assertRaises(h.AdmissionRejected) as cm:
            fn(*args,**kwargs)
        self.assertEqual(cm.exception.code,code)
        self.assertEqual(str(cm.exception),code)
    def test_independent_user_and_global_budgets(self):
        self.assertEqual(self.reserve(1,100,4500)["userRemaining"],0)
        self.denied("USER_DAILY_LIMIT",self.reserve,1,101,1)
        self.assertEqual(self.reserve(2,100,4500)["globalRemaining"],0)
        self.denied("GLOBAL_DAILY_LIMIT",self.reserve,3,101,1)
    def test_duplicate_same_user_and_across_day(self):
        self.reserve(1,100,10)
        self.denied("DUPLICATE_REQUEST",self.reserve,1,100,10)
        self.denied("DUPLICATE_REQUEST",self.reserve,1,100,10,DAY+timedelta(days=1))
        self.assertEqual(self.reserve(2,100,10)["userRemaining"],4490)
    def test_daily_rollover_does_not_refund_prior_day(self):
        self.reserve(1,100,4500)
        self.assertEqual(self.reserve(1,101,4500,DAY+timedelta(days=1))["userRemaining"],0)
        self.denied("LEDGER_CLOCK_OR_STATE_INVALID",self.reserve,2,102,1,DAY)
    def test_per_user_and_global_request_count(self):
        for i in range(12):
            self.reserve(1,100+i,1)
        self.denied("USER_DAILY_LIMIT",self.reserve,1,150,1)
        for i in range(12):
            self.reserve(2,200+i,1)
        self.denied("GLOBAL_DAILY_LIMIT",self.reserve,3,300,1)
    def test_parallel_never_overspends(self):
        def attempt(n):
            try:
                self.reserve(1 if n%2 else 2,100+n,1000)
                return True
            except h.AdmissionRejected as e:
                self.assertIn(e.code,{"USER_DAILY_LIMIT","GLOBAL_DAILY_LIMIT"})
                return False
        with ThreadPoolExecutor(max_workers=8) as pool:
            outcomes=list(pool.map(attempt,range(16)))
        self.assertEqual(sum(outcomes),8)
        with sqlite3.connect(self.path) as db:
            self.assertEqual(db.execute("SELECT SUM(reserved) FROM admissions").fetchone()[0],8000)
    def test_concurrent_duplicate(self):
        def attempt(_):
            try:
                self.reserve(1,100,100)
                return True
            except h.AdmissionRejected as e:
                self.assertEqual(e.code,"DUPLICATE_REQUEST")
                return False
        with ThreadPoolExecutor(max_workers=6) as pool:
            self.assertEqual(sum(pool.map(attempt,range(6))),1)
    def test_missing_ledger_does_not_get_created(self):
        self.path.unlink()
        self.denied("LEDGER_UNAVAILABLE",self.reserve,1,100,100)
        self.assertFalse(self.path.exists())
    def test_initialization_never_overwrites(self):
        self.reserve(1,100,4500)
        self.denied("LEDGER_INITIALIZATION_FAILED",h.initialize_new,self.path)
        self.denied("USER_DAILY_LIMIT",self.reserve,1,101,1)
    def test_invalid_costs_and_ids_rejected(self):
        for cost in (False,0,-1,4501,1.0,"1"):
            self.denied("COST_NOT_SUPPORTED",self.reserve,1,100,cost)
        self.denied("INVALID_REQUEST_ID",h.reserve_request,self.path,"not-a-user",uid(100),1,now=DAY)
        self.denied("INVALID_REQUEST_ID",h.reserve_request,self.path,uid(1),"invalid",1,now=DAY)
    def test_bad_version_and_corrupted_schema_fail_closed(self):
        with sqlite3.connect(self.path) as db:
            db.execute("PRAGMA user_version=99")
        self.denied("LEDGER_VERSION_MISMATCH",self.reserve,1,100,1)
        with sqlite3.connect(self.path) as db:
            db.execute("PRAGMA user_version=1")
            db.execute("DROP TABLE admissions")
        self.denied("LEDGER_UNAVAILABLE",self.reserve,1,100,1)
    def test_replay_retention_is_bounded(self):
        self.reserve(1,100,1)
        self.denied("DUPLICATE_REQUEST",self.reserve,1,100,1,DAY+timedelta(days=6))
        self.reserve(1,100,1,DAY+timedelta(days=7))
        with sqlite3.connect(self.path) as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM admissions").fetchone()[0],1)
