"""Offline-qualified staging auth adapter; not connected to the public AI API.

Use the caller's Supabase access token, never a service-role key. Check
the authoritative user and lifetime grant for every request. No token
storage, retries, or production endpoints. This module does not run AI.
"""
import re
from uuid import UUID

import requests

STAGING_ORIGIN = "https://gzjxvcrfrglhuwggyvlu.supabase.co"
JWT = re.compile(r"[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+")
KEY = re.compile(r"sb_publishable_[A-Za-z0-9_-]+")


class AuthRejected(Exception):
    """Fixed safe error: no provider response, email or token in its message."""

    def __init__(self, status, code):
        super().__init__(code)
        self.status = status
        self.code = code


def _access_token(authorization):
    if not isinstance(authorization, str) or len(authorization) > 8192:
        raise AuthRejected(401, "AUTH_REQUIRED")
    prefix, _, token = authorization.partition(" ")
    if prefix.lower() != "bearer" or not JWT.fullmatch(token):
        raise AuthRejected(401, "AUTH_REQUIRED")
    return token


def _confirmed_id(user):
    if not isinstance(user, dict):
        raise AuthRejected(503, "AUTH_INVALID_RESPONSE")
    if (
        user.get("is_anonymous") is not False
        or user.get("role") != "authenticated"
        or not isinstance(user.get("email_confirmed_at"), str)
        or not user["email_confirmed_at"].strip()
    ):
        raise AuthRejected(403, "ACCOUNT_NOT_VERIFIED")
    raw = user.get("id")
    try:
        if not isinstance(raw, str) or str(UUID(raw)) != raw:
            raise ValueError()
    except (ValueError, AttributeError):
        raise AuthRejected(503, "AUTH_INVALID_RESPONSE") from None
    return raw


class StagingAuth:
    """Independent adapter; instantiate only in a dedicated staging service."""

    def __init__(self, publishable_key):
        if not isinstance(publishable_key, str) or not KEY.fullmatch(publishable_key):
            raise AuthRejected(503, "AUTH_NOT_CONFIGURED")
        self._key = publishable_key

    def _get(self, session, path, headers, params=None, *, identity=False):
        try:
            response = session.get(
                STAGING_ORIGIN + path,
                headers=headers,
                params=params,
                allow_redirects=False,
                timeout=(3.05, 8),
            )
        except requests.RequestException:
            raise AuthRejected(503, "AUTH_UNAVAILABLE") from None
        if response.status_code in (400, 401, 403) and identity:
            raise AuthRejected(401, "AUTH_INVALID")
        if response.status_code in (401, 403):
            raise AuthRejected(403, "ACCESS_DENIED")
        if response.status_code != 200:
            raise AuthRejected(503, "AUTH_UNAVAILABLE")
        try:
            return response.json()
        except (ValueError, TypeError):
            raise AuthRejected(503, "AUTH_INVALID_RESPONSE") from None

    def authorize(self, authorization):
        token = _access_token(authorization)
        headers = {"Authorization": "Bearer " + token, "apikey": self._key}
        with requests.Session() as session:
            # Do not use ambient proxy or netrc settings for bearer credentials.
            session.trust_env = False
            user_id = _confirmed_id(
                self._get(session, "/auth/v1/user", headers, identity=True)
            )
            grants = self._get(
                session,
                "/rest/v1/speakbase_lifetime_grants",
                headers,
                {
                    "select": "user_id,access_kind",
                    "user_id": "eq." + user_id,
                    "access_kind": "eq.lifetime",
                    "limit": "2",
                },
            )
        if grants == []:
            raise AuthRejected(403, "PREMIUM_REQUIRED")
        if (
            not isinstance(grants, list)
            or len(grants) != 1
            or not isinstance(grants[0], dict)
            or grants[0].get("user_id") != user_id
            or grants[0].get("access_kind") != "lifetime"
        ):
            raise AuthRejected(503, "AUTH_INVALID_RESPONSE")
        return user_id
