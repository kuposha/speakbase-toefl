"""Draft hosted admission ledger; no inference or network calls.

Not integrated with any HTTP endpoint. The caller must pass a verified user's
UUID, a unique request UUID and a SERVER-CALCULATED conservative cost for all
possible model attempts. Never use prices/costs from the learner's request.
Requires one persistent private SQLite database shared by all workers.
"""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import sqlite3
from uuid import UUID

GLOBAL_DAILY_NEURONS = 9000
USER_DAILY_NEURONS = 4500
GLOBAL_DAILY_REQUESTS = 24
USER_DAILY_REQUESTS = 12
REPLAY_RETENTION_DAYS = 7
SCHEMA_VERSION = 1

class AdmissionRejected(Exception):
    """Fixed status only. No private IDs, tokens, paths or query text."""
    def __init__(self,status,code):
        super().__init__(code)
        self.status=status
        self.code=code

def _uuid(value):
    try:
        if isinstance(value,str) and str(UUID(value))==value:
            return value
    except (ValueError,TypeError):
        pass
    raise AdmissionRejected(400,"INVALID_REQUEST_ID")

def _path(path):
    try:
        p=Path(path)
        if not p.is_absolute() or p.is_symlink():
            raise ValueError()
        return p
    except (ValueError,TypeError,OSError):
        raise AdmissionRejected(503,"LEDGER_UNAVAILABLE") from None

def initialize_new(path):
    """Operator-only provisioning. Never automatically reset a missing ledger."""
    p=_path(path)
    try:
        # Exclusive creation; no truncation of an existing budget.
        with p.open("xb"):
            pass
        with sqlite3.connect(p.as_uri()+"?mode=rw",uri=True,timeout=3) as db:
            db.execute("CREATE TABLE state (id INTEGER PRIMARY KEY CHECK(id=1), last_day TEXT NOT NULL)")
            db.execute("INSERT INTO state VALUES(1,'0001-01-01')")
            db.execute("""CREATE TABLE admissions (
                day TEXT NOT NULL, user_id TEXT NOT NULL, request_id TEXT NOT NULL,
                reserved INTEGER NOT NULL CHECK(reserved BETWEEN 1 AND 4500),
                PRIMARY KEY(user_id,request_id))""")
            db.execute("CREATE INDEX admissions_day ON admissions(day,user_id)")
            db.execute("PRAGMA user_version=1")
    except (OSError,sqlite3.Error):
        raise AdmissionRejected(503,"LEDGER_INITIALIZATION_FAILED") from None

def reserve_request(path,user_id,request_id,server_cost,*,now=None):
    """Reserve before inference, atomically. No refunds or automatic retries.

    Identifiers are retained for seven UTC days for deduplication, not answers.
    A repeated request is rejected (not replayed). Time is server-controlled;
    the injectable clock is for tests only.
    """
    user_id=_uuid(user_id)
    request_id=_uuid(request_id)
    if type(server_cost) is not int or not 1<=server_cost<=USER_DAILY_NEURONS:
        raise AdmissionRejected(503,"COST_NOT_SUPPORTED")
    moment=now if now is not None else datetime.now(timezone.utc)
    if not isinstance(moment,datetime) or moment.tzinfo is None or moment.utcoffset() is None:
        raise AdmissionRejected(503,"CLOCK_UNAVAILABLE")
    day=moment.astimezone(timezone.utc).date()
    stamp=day.isoformat()
    cutoff=(day-timedelta(days=REPLAY_RETENTION_DAYS-1)).isoformat()
    p=_path(path)
    if not p.is_file():
        raise AdmissionRejected(503,"LEDGER_UNAVAILABLE")
    try:
        # mode=rw is important: a missing database is never recreated on demand.
        with sqlite3.connect(p.as_uri()+"?mode=rw",uri=True,timeout=3) as db:
            db.execute("BEGIN IMMEDIATE")
            if db.execute("PRAGMA user_version").fetchone()!=(SCHEMA_VERSION,):
                raise AdmissionRejected(503,"LEDGER_VERSION_MISMATCH")
            state=db.execute("SELECT last_day FROM state WHERE id=1").fetchone()
            if state is None or not isinstance(state[0],str) or state[0]>stamp:
                raise AdmissionRejected(503,"LEDGER_CLOCK_OR_STATE_INVALID")
            db.execute("DELETE FROM admissions WHERE day<?",(cutoff,))
            if db.execute("SELECT 1 FROM admissions WHERE user_id=? AND request_id=?",
                          (user_id,request_id)).fetchone():
                raise AdmissionRejected(409,"DUPLICATE_REQUEST")
            total,count=db.execute("SELECT COALESCE(SUM(reserved),0),COUNT(*) FROM admissions WHERE day=?",(stamp,)).fetchone()
            own,own_count=db.execute("SELECT COALESCE(SUM(reserved),0),COUNT(*) FROM admissions WHERE day=? AND user_id=?",(stamp,user_id)).fetchone()
            if total+server_cost>GLOBAL_DAILY_NEURONS or count>=GLOBAL_DAILY_REQUESTS:
                raise AdmissionRejected(429,"GLOBAL_DAILY_LIMIT")
            if own+server_cost>USER_DAILY_NEURONS or own_count>=USER_DAILY_REQUESTS:
                raise AdmissionRejected(429,"USER_DAILY_LIMIT")
            db.execute("INSERT INTO admissions VALUES(?,?,?,?)",(stamp,user_id,request_id,server_cost))
            db.execute("UPDATE state SET last_day=? WHERE id=1",(stamp,))
        return {"reserved":server_cost,"day":stamp,
                "userRemaining":USER_DAILY_NEURONS-own-server_cost,
                "globalRemaining":GLOBAL_DAILY_NEURONS-total-server_cost}
    except AdmissionRejected:
        raise
    except (sqlite3.Error,OSError):
        raise AdmissionRejected(503,"LEDGER_UNAVAILABLE") from None
