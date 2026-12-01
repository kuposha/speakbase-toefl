"""Opt-in Workers AI transport. No credentials in the client or logs.

This adapter is a qualification candidate, not an approved production backend.
Use only a Workers Free account without paid AI Gateway credits.
"""
import json
import logging
import os
import re
import sqlite3
from contextlib import contextmanager
from contextvars import ContextVar
from datetime import datetime, timezone
from pathlib import Path
import requests

MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast"
# Published 2026-11-18: neurons per million tokens, rounded upward.
INPUT_RATE = 26668
OUTPUT_RATE = 204805
DAILY_LIMIT = 9000
MAX_REQUEST_BYTES = 64000
MAX_OUTPUT = 2000
_QUALIFICATION = ContextVar('cloud_qualification', default=False)

@contextmanager
def qualification_session():
    marker = _QUALIFICATION.set(True)
    try:
        yield
    finally:
        _QUALIFICATION.reset(marker)

class CloudUnavailable(requests.RequestException):
    """Fixed, safe transport error; never carries upstream content."""

class CloudQuota(CloudUnavailable):
    pass

class CloudProviderRejected(CloudUnavailable):
    """Only locally defined categories; never an upstream message or body."""
    def __init__(self, code):
        self.code = code
        super().__init__(code)

_PROVIDER_CODES = {
    5007:"MODEL_NOT_FOUND", 5004:"INVALID_REQUEST", 3003:"INVALID_REQUEST",
    5018:"MODEL_ACCESS_DENIED", 3041:"MODEL_ACCESS_DENIED",
    5016:"MODEL_AGREEMENT_REQUIRED", 3023:"ACCOUNT_BLOCKED",
    5035:"PAID_PLAN_REQUIRED", 3036:"PROVIDER_DAILY_LIMIT",
    3040:"PROVIDER_BUSY",
}
_HTTP_CODES = {400:"INVALID_REQUEST",401:"AUTHENTICATION_FAILED",
               403:"ACCESS_DENIED",404:"MODEL_NOT_FOUND",429:"PROVIDER_RATE_LIMIT"}

def rejection_code(reply):
    try:
        envelope=reply.json()
    except (ValueError,TypeError):
        envelope=None
    errors=envelope.get("errors",[]) if isinstance(envelope,dict) else []
    if isinstance(errors,list):
        for error in errors:
            code=error.get("code") if isinstance(error,dict) else None
            if type(code) is int and code in _PROVIDER_CODES:
                return _PROVIDER_CODES[code]
    if reply.status_code in _HTTP_CODES:
        return _HTTP_CODES[reply.status_code]
    if 500 <= reply.status_code <= 599:
        return "PROVIDER_SERVER_ERROR"
    return "PROVIDER_REJECTED"

def config():
    account = os.getenv("SB_CF_ACCOUNT_ID", "")
    token = os.getenv("SB_CF_API_TOKEN", "")
    ledger = os.getenv("SB_CF_QUOTA_DB", "")
    if (os.getenv("SB_CF_FREE_PLAN_CONFIRMED") != "yes"
        or not re.fullmatch(r"[a-fA-F0-9]{32}", account)
        or not token or not ledger or not Path(ledger).is_absolute()):
        raise CloudUnavailable("Cloud configuration incomplete")
    return account, token, ledger

def make_request(payload):
    options = payload["options"]
    maximum = options["num_predict"]
    if type(maximum) is not int or not 1 <= maximum <= MAX_OUTPUT:
        raise ValueError("Invalid cloud output cap")
    if not isinstance(payload["format"], dict):
        raise ValueError("Cloud assessment requires a schema")
    return {"messages": payload["messages"], "stream": False,
            "temperature": options.get("temperature", 0),
            "max_tokens": maximum,
            "response_format": {"type": "json_schema", "json_schema": payload["format"]}}

def reservation(body):
    size = len(json.dumps(body, ensure_ascii=False).encode("utf-8"))
    if size > MAX_REQUEST_BYTES:
        raise CloudUnavailable("Cloud request exceeds size cap")
    # Conservative engineering allowance, not a provider billing guarantee:
    # count every UTF-8 byte as a token, plus template overhead; never refund.
    return ((size + 1024) * INPUT_RATE + body["max_tokens"] * OUTPUT_RATE + 999999) // 1000000

def reserve(ledger, amount, day=None):
    if type(amount) is not int or not 0 < amount <= DAILY_LIMIT:
        raise CloudQuota("Cloud daily cap reached")
    day = day or datetime.now(timezone.utc).date().isoformat()
    try:
        # Atomic across processes sharing the same persistent SQLite file.
        with sqlite3.connect(ledger, timeout=3) as db:
            db.execute("CREATE TABLE IF NOT EXISTS quota(day TEXT PRIMARY KEY, reserved INTEGER NOT NULL)")
            db.execute("BEGIN IMMEDIATE")
            row = db.execute("SELECT reserved FROM quota WHERE day=?", (day,)).fetchone()
            used = row[0] if row else 0
            if type(used) is not int or not 0 <= used <= DAILY_LIMIT or used + amount > DAILY_LIMIT:
                raise CloudQuota("Cloud daily cap reached")
            db.execute("INSERT INTO quota(day,reserved) VALUES(?,?) ON CONFLICT(day) DO UPDATE SET reserved=excluded.reserved", (day, used + amount))
    except sqlite3.Error:
        raise CloudUnavailable("Cloud quota ledger unavailable") from None

def infer(payload, timeout):
    if not _QUALIFICATION.get():
        raise CloudUnavailable('Cloud inference is restricted to the synthetic qualification runner')
    account, token, ledger = config()
    body = make_request(payload)
    reserve(ledger, reservation(body))
    url = f"https://api.cloudflare.com/client/v4/accounts/{account}/ai/run/{MODEL}"
    try:
        # Ignore ambient proxies/netrc; do not follow redirects with credentials.
        with requests.Session() as session:
            session.trust_env = False
            reply = session.post(url, json=body,
                headers={"Authorization": f"Bearer {token}"},
                timeout=min(timeout, 60), allow_redirects=False)
            if reply.status_code != 200:
                code=rejection_code(reply)
                if reply.status_code == 429:
                    raise CloudQuota(code)
                raise CloudProviderRejected(code)
            envelope = reply.json()
    except CloudUnavailable:
        raise
    except (requests.RequestException, ValueError):
        raise CloudUnavailable("Cloud provider unavailable") from None
    if not isinstance(envelope, dict) or envelope.get("success") is not True:
        raise CloudProviderRejected("PROVIDER_REJECTED")
    result = envelope.get("result")
    if not isinstance(result, dict):
        raise ValueError("Invalid cloud result")
    value = result.get("response")
    if isinstance(value, dict):
        value = json.dumps(value, ensure_ascii=False)
    if not isinstance(value, str) or not value.strip() or len(value) > 64000:
        raise ValueError("Invalid cloud structured response")
    # Preserve the existing Ollama-shaped internal interface, not its identity.
    return {"message": {"content": value}}

def probe_status():
    """Real, small synthetic call; never sends user data."""
    schema = {"type":"object","properties":{"ready":{"type":"boolean"}},
              "required":["ready"],"additionalProperties":False}
    payload = {"messages":[{"role":"system","content":"Return only a JSON object with ready true."},
                           {"role":"user","content":"Synthetic availability check."}],
               "format":schema,"options":{"temperature":0,"num_predict":64}}
    try:
        value = json.loads(infer(payload, 15)["message"]["content"])
        return "READY" if isinstance(value, dict) and set(value) == {"ready"} and value["ready"] is True else "PROBE_SCHEMA_MISMATCH"
    except CloudProviderRejected as error:
        return error.code if error.code in set(_PROVIDER_CODES.values()) | set(_HTTP_CODES.values()) | {"PROVIDER_SERVER_ERROR","PROVIDER_REJECTED"} else "TRANSPORT_UNAVAILABLE"
    except CloudQuota as error:
        code=str(error)
        return code if code in {"PROVIDER_DAILY_LIMIT","PROVIDER_BUSY","PROVIDER_RATE_LIMIT"} else "QUOTA_LIMIT"
    except CloudUnavailable:
        return "TRANSPORT_UNAVAILABLE"
    except (requests.RequestException, ValueError, KeyError, TypeError):
        return "PROBE_INVALID_RESPONSE"

def probe():
    status=probe_status()
    if status != "READY" and _QUALIFICATION.get():
        logging.getLogger("speakbase.cloud").warning("Synthetic cloud health: %s",status)
    return status == "READY"
