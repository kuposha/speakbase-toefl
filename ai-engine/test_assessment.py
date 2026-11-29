
import unittest
from copy import deepcopy
from scoring import validate_assessment

SCHEMA = {
    "type": "object",
    "properties": {
        "practice_estimate": {"type": "integer", "minimum": 0, "maximum": 5},
        "criteria": {
            "type": "object",
            "properties": {"grammar": {"type": "integer", "minimum": 0, "maximum": 5}},
            "required": ["grammar"], "additionalProperties": False,
        },
        "issues": {"type": "array", "maxItems": 2, "items": {
            "type": "object", "properties": {
                "quote": {"type": "string"}, "issue": {"type": "string"}, "suggestion": {"type": "string"}
            }, "required": ["quote", "issue", "suggestion"], "additionalProperties": False,
        }},
    },
    "required": ["practice_estimate", "criteria", "issues"], "additionalProperties": False,
}

class AssessmentValidationTests(unittest.TestCase):
    def setUp(self):
        self.response = "She go to class."
        self.good = {"practice_estimate": 3, "criteria": {"grammar": 2}, "issues": [
            {"quote": "She go", "issue": "Agreement", "suggestion": "She goes"}
        ]}

    def test_grounded_correction(self):
        self.assertEqual(validate_assessment(self.good, SCHEMA, self.response), self.good)

    def test_clean_answer(self):
        valid = {"practice_estimate": 5, "criteria": {"grammar": 5}, "issues": []}
        self.assertEqual(validate_assessment(valid, SCHEMA, "She goes to class."), valid)

    def test_invalid_scores(self):
        for value in [-1, 6, True, "5", 4.5, None]:
            with self.subTest(value=value):
                bad = deepcopy(self.good)
                bad["practice_estimate"] = value
                with self.assertRaises(ValueError):
                    validate_assessment(bad, SCHEMA, self.response)

    def test_reject_fabricated_or_blank_quote(self):
        for quote in ["She went", "", " "]:
            bad = deepcopy(self.good)
            bad["issues"][0]["quote"] = quote
            with self.assertRaises(ValueError):
                validate_assessment(bad, SCHEMA, self.response)

    def test_invalid_shape(self):
        for field, value in [("criteria", {}), ("issues", "none"), ("issues", [1]), ("issues", self.good["issues"] * 3), ("unexpected", 1)]:
            bad = deepcopy(self.good)
            bad[field] = value
            with self.assertRaises(ValueError):
                validate_assessment(bad, SCHEMA, self.response)

if __name__ == "__main__":
    unittest.main()
