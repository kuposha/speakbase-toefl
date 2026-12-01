import re
import math

_WORDS = re.compile(r"[a-z]+(?:'[a-z]+)?", re.I)


def tokens(text: str) -> list[str]:
    return [word.lower() for word in _WORDS.findall((text or "").replace("’", "'"))]


def edit_distance(left: list[str], right: list[str]) -> int:
    previous = list(range(len(right) + 1))
    for i, word in enumerate(left, 1):
        current = [i]
        for j, other in enumerate(right, 1):
            current.append(min(
                current[-1] + 1,
                previous[j] + 1,
                previous[j - 1] + (word != other),
            ))
        previous = current
    return previous[-1]


def word_error_rate(reference: str, hypothesis: str) -> float:
    expected, heard = tokens(reference), tokens(hypothesis)
    if not expected:
        return 0.0 if not heard else 1.0
    return edit_distance(expected, heard) / len(expected)


def repeat_alignment(reference: str, hypothesis: str):
    """Word-level Levenshtein alignment, not an acoustic error detector."""
    expected, heard = tokens(reference), tokens(hypothesis)
    if not expected or not heard:
        raise ValueError("A reference and a transcript containing English words are required")
    # The supported task is a short sentence; bound memory for unexpected input.
    if len(expected) > 400 or len(heard) > 1200:
        raise ValueError("The repetition is too long to align")
    matrix = [list(range(len(heard) + 1))]
    for i, word in enumerate(expected, 1):
        row = [i]
        for j, other in enumerate(heard, 1):
            row.append(min(row[-1] + 1, matrix[-1][j] + 1, matrix[-1][j-1] + (word != other)))
        matrix.append(row)
    i, j = len(expected), len(heard)
    differences = []
    counts = {"missing": 0, "extra": 0, "substituted": 0}
    while i or j:
        if i and j and matrix[i][j] == matrix[i-1][j-1] + (expected[i-1] != heard[j-1]):
            if expected[i-1] != heard[j-1]:
                differences.append({"kind": "substituted", "expected": expected[i-1], "heard": heard[j-1]})
                counts["substituted"] += 1
            i -= 1; j -= 1
        elif i and matrix[i][j] == matrix[i-1][j] + 1:
            differences.append({"kind": "missing", "expected": expected[i-1], "heard": ""})
            counts["missing"] += 1
            i -= 1
        else:
            differences.append({"kind": "extra", "expected": "", "heard": heard[j-1]})
            counts["extra"] += 1
            j -= 1
    return matrix[-1][-1] / len(expected), counts, list(reversed(differences))[:20]


def repeat_practice_estimate(reference: str, hypothesis: str, pronunciation_accuracy: float | None = None):
    error_rate, counts, differences = repeat_alignment(reference, hypothesis)
    exactness = max(0.0, 1.0 - error_rate)
    if pronunciation_accuracy is None:
        quality = exactness
    else:
        if type(pronunciation_accuracy) not in (int, float) or not math.isfinite(pronunciation_accuracy) or not 0 <= pronunciation_accuracy <= 100:
            raise ValueError("Invalid pronunciation accuracy")
        acoustic = pronunciation_accuracy / 100.0
        # No matching words must not earn credit from acoustics alone.
        quality = min(exactness, 0.65 * exactness + 0.35 * acoustic)
    return {
        "practice_estimate": max(0, min(5, round(5 * quality))),
        "exactness_percent": round(exactness * 100),
        "word_error_rate": round(error_rate, 3),
        "alignment_counts": counts,
        "word_alignment": differences,
        "assessment_basis": "transcript_and_acoustics" if pronunciation_accuracy is not None else "text_match",
    }


def validate_assessment(value, schema: dict, learner_response: str, *, empty_example=False):
    """Validate the known structured-output schema before publishing a model result."""
    def visit(item, spec, path):
        kind = spec.get("type")
        if kind == "object":
            if not isinstance(item, dict):
                raise ValueError(path + ": expected object")
            fields = spec.get("properties", {})
            if not set(spec.get("required", [])).issubset(item):
                raise ValueError(path + ": missing required fields")
            if spec.get("additionalProperties") is False and not set(item).issubset(fields):
                raise ValueError(path + ": unexpected fields")
            for key, child in fields.items():
                if key in item:
                    visit(item[key], child, path + "." + key)
        elif kind == "array":
            if not isinstance(item, list) or len(item) > spec.get("maxItems", 100):
                raise ValueError(path + ": invalid list")
            for index, child in enumerate(item):
                visit(child, spec["items"], path + "[" + str(index) + "]")
        elif kind == "integer":
            if type(item) is not int or not spec.get("minimum", -10**9) <= item <= spec.get("maximum", 10**9):
                raise ValueError(path + ": invalid score")
        elif kind == "string":
            if "enum" in spec and item not in spec["enum"]:
                raise ValueError(path + ": unexpected category")
            allow_empty = (empty_example and path == "assessment.improved_version" and item == "")
            if not isinstance(item, str) or len(item) > 12000 or (not item.strip() and not allow_empty):
                raise ValueError(path + ": invalid text")
        else:
            raise ValueError(path + ": unsupported schema type")

    visit(value, schema, "assessment")
    for issue in value.get("issues", []):
        quote = issue.get("quote", "")
        if not quote.strip() or quote not in learner_response:
            raise ValueError("Correction does not quote the learner response exactly")
    return value
