"""No actual Supabase credentials, requests or accounts in these tests."""
import unittest
from unittest.mock import Mock, patch

import requests
from staging_ai_auth import AuthRejected, STAGING_ORIGIN, StagingAuth

USER = "00000000-0000-4000-8000-000000000001"
OTHER = "00000000-0000-4000-8000-000000000002"
TOKEN = "Bearer synthetic.header.signature"
KEY = "sb_publishable_fixture"


def reply(status, body):
    response = Mock(status_code=status)
    response.json.return_value = body
    return response


def account(**overrides):
    return dict(id=USER, role="authenticated", is_anonymous=False,
                email_confirmed_at="2026-01-01T00:00:00Z", **{}) | overrides


class StagingAuthTests(unittest.TestCase):
    def setUp(self):
        self.patcher = patch("staging_ai_auth.requests.Session")
        self.sessions = self.patcher.start()
        self.addCleanup(self.patcher.stop)
        self.session = self.sessions.return_value.__enter__.return_value
        self.auth = StagingAuth(KEY)

    def rejected(self, token, status, code):
        with self.assertRaises(AuthRejected) as cm:
            self.auth.authorize(token)
        self.assertEqual((cm.exception.status, cm.exception.code), (status, code))
        self.assertEqual(str(cm.exception), code)

    def test_exact_verified_user_and_lifetime_grant(self):
        self.session.get.side_effect = [
            reply(200, account()),
            reply(200, [{"user_id": USER, "access_kind": "lifetime"}]),
        ]
        self.assertEqual(self.auth.authorize(TOKEN), USER)
        self.assertFalse(self.session.trust_env)
        first, second = self.session.get.call_args_list
        self.assertEqual(first.args[0], STAGING_ORIGIN + "/auth/v1/user")
        self.assertEqual(second.args[0], STAGING_ORIGIN + "/rest/v1/speakbase_lifetime_grants")
        for call in (first, second):
            self.assertFalse(call.kwargs["allow_redirects"])
            self.assertEqual(call.kwargs["headers"], {"Authorization": TOKEN, "apikey": KEY})
            self.assertEqual(call.kwargs["timeout"], (3.05, 8))
        self.assertEqual(second.kwargs["params"]["user_id"], "eq." + USER)
        self.assertEqual(second.kwargs["params"]["access_kind"], "eq.lifetime")

    def test_invalid_bearer_never_connects(self):
        for token in (None, "", "Basic a.b.c", "Bearer a", "Bearer a.b.c\n", "Bearer " + "x"*8192):
            self.rejected(token, 401, "AUTH_REQUIRED")
        self.sessions.assert_not_called()

    def test_no_service_role_or_legacy_key(self):
        for key in ("sb_secret_fixture", "legacy.jwt.key", "", None):
            with self.assertRaises(AuthRejected) as cm:
                StagingAuth(key)
            self.assertEqual(cm.exception.code, "AUTH_NOT_CONFIGURED")
        self.sessions.assert_not_called()

    def test_invalid_token_and_redirect(self):
        for status in (400, 401, 403):
            self.session.get.side_effect = [reply(status, {"message": "private"})]
            self.rejected(TOKEN, 401, "AUTH_INVALID")
        self.session.get.side_effect = [reply(302, {"location": "https://other.invalid"})]
        self.rejected(TOKEN, 503, "AUTH_UNAVAILABLE")

    def test_unconfirmed_anonymous_or_non_user(self):
        for user in (account(email_confirmed_at=None), account(is_anonymous=True),
                     account(role="service_role"), account(is_anonymous=None)):
            self.session.get.reset_mock()
            self.session.get.side_effect = [reply(200, user)]
            self.rejected(TOKEN, 403, "ACCOUNT_NOT_VERIFIED")
            self.assertEqual(self.session.get.call_count, 1)

    def test_wrong_identity_and_malformed_grant(self):
        for grants in ([{"user_id": OTHER, "access_kind": "lifetime"}],
                       [{"user_id": USER, "access_kind": "trial"}],
                       [{"user_id": USER, "access_kind": "lifetime"}]*2, None):
            self.session.get.side_effect = [reply(200, account()), reply(200, grants)]
            self.rejected(TOKEN, 503, "AUTH_INVALID_RESPONSE")

    def test_no_grant_and_denied_grant(self):
        self.session.get.side_effect = [reply(200, account()), reply(200, [])]
        self.rejected(TOKEN, 403, "PREMIUM_REQUIRED")
        self.session.get.side_effect = [reply(200, account()), reply(403, {})]
        self.rejected(TOKEN, 403, "ACCESS_DENIED")

    def test_no_cache_of_premium(self):
        self.session.get.side_effect = [
            reply(200, account()), reply(200, [{"user_id": USER, "access_kind": "lifetime"}]),
            reply(200, account()), reply(200, []),
        ]
        self.assertEqual(self.auth.authorize(TOKEN), USER)
        self.rejected(TOKEN, 403, "PREMIUM_REQUIRED")
        self.assertEqual(self.session.get.call_count, 4)

    def test_timeout_and_bad_json_are_sanitized(self):
        self.session.get.side_effect = requests.Timeout("private token or URL")
        self.rejected(TOKEN, 503, "AUTH_UNAVAILABLE")
        response = reply(200, None)
        response.json.side_effect = ValueError("private body")
        self.session.get.side_effect = [response]
        self.rejected(TOKEN, 503, "AUTH_INVALID_RESPONSE")
