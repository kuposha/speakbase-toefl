"""Opt-in compact grammar output experiment; no inference, no scoring rules.

The model still determines every numeric criterion and every specific error.
The normal full assessment validator remains authoritative. This module only
renders a short Russian summary from explicitly returned criteria, avoiding
three redundant free-form text fields in the model's generated JSON.
"""
import copy
from scoring import validate_assessment

PRESENTATION_FIELDS = ("overall_feedback", "strengths", "next_step")
SCORES = ("task_fulfilment", "grammar_accuracy", "target_control", "naturalness")
LABELS = {
    "task_fulfilment": "выполнение задания",
    "grammar_accuracy": "грамматическая точность",
    "target_control": "целевая конструкция",
    "naturalness": "естественность",
}

def compact_schema(full_schema):
    schema = copy.deepcopy(full_schema)
    for field in PRESENTATION_FIELDS:
        del schema["properties"][field]
        schema["required"].remove(field)
    return schema

def expand_assessment(raw, schema, response):
    # First reject invalid/missing/extra fields, fake quotes and invalid scores.
    # No coercion, correction of model grades, or deletion of reported errors.
    validate_assessment(raw, schema, response)
    result = copy.deepcopy(raw)
    relevance = raw["task_relevance"]
    effective_task = 0 if relevance == "none" else raw["task_fulfilment"]
    display = dict((k, raw[k]) for k in SCORES)
    display["task_fulfilment"] = effective_task
    result["overall_feedback"] = (
        "По оценке модели: " + "; ".join(
            f"{LABELS[key]} — {display[key]}/5" for key in SCORES
        ) + "."
    )
    result["strengths"] = []
    # These are attributed criterion summaries, not invented evidence or
    # claims about a particular sentence. Do not praise irrelevant responses.
    if relevance != "none":
        for key in ("target_control", "grammar_accuracy", "naturalness"):
            if raw[key] >= 4:
                result["strengths"].append(
                    f"По оценке модели, {LABELS[key]} — сильная сторона ответа ({raw[key]}/5)."
                )
            if len(result["strengths"]) == 2:
                break
    if relevance == "none":
        step = "Вернись к условию задания и напиши осмысленный ответ по указанной теме с целевой грамматикой."
    elif raw["issues"]:
        first = next((i for i in raw["issues"] if i["severity"] == "major"), raw["issues"][0])
        step = "Разбери указанное исправление по правилу: " + first["rule"] + ". Затем повтори задание."
        if effective_task < 4:
            step += " Сверь также выполнение всех пунктов условия."
    elif effective_task < 4:
        step = "Сверь ответ с каждым пунктом условия и дополни то, что не выполнено."
    elif raw["target_control"] < 4:
        step = "Перечитай правило целевой конструкции и составь новый пример по условию."
    elif min(raw["grammar_accuracy"], raw["naturalness"]) < 4:
        step = "Перечитай ответ, проверь грамматические формы и естественность. Конкретная ошибка моделью не указана."
    else:
        step = "Закрепи конструкцию новым самостоятельным примером."
    result["next_step"] = step
    return result


def response_evidence_index(response):
    """Literal navigation aid only. No grammatical classification or score.
    Keep all original punctuation/markup and the original response in the request.
    A span is a locator, not a counted grammatical sentence (abbreviations etc.).
    """
    import re
    # Bound additional context without truncating the actual learner answer.
    if len(response) > 1600:
        return None
    parts = [piece.strip() for piece in re.split(r"\r?\n+|(?<=[.!?])\s+", response) if piece.strip()]
    if len(parts) > 24:
        return None
    marked = [m.group(0) for m in re.finditer(r"__[^_\r\n]{1,100}__", response)]
    if len(marked) > 32:
        return None
    assert all(part in response for part in parts) and all(part in response for part in marked)
    return {"spans": {f"S{i+1}": part for i, part in enumerate(parts)}, "literal_double_underscore_marks": marked}
