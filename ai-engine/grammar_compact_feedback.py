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

def expand_assessment(raw, schema, response, *, empty_example=False):
    # First reject invalid/missing/extra fields, fake quotes and invalid scores.
    # No coercion, correction of model grades, or deletion of reported errors.
    validate_assessment(raw, schema, response, empty_example=empty_example)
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


def explicit_task_only_issue(issue):
    """Reject an explicitly topical rather than linguistic correction.
    Not a semantic classifier. Do not treat every mention of a task as an error.
    """
    import re
    explanation=issue["explanation"].lower()
    rule=issue["rule"].lower()
    return bool(re.match(r"^(?:ответ|текст|предложение)\s+не\s+соответству\w*\s+(?:теме|условию|заданию)",explanation)
                or re.match(r"^(?:topic mismatch|off.topic|task relevance|task fulfilment|task fulfillment|несоответствие теме)(?:\b|:)",rule,re.I))

def explicit_valid_grammar_replacement(issue):
    """Reject model's own acknowledgement of grammatical validity when the
    only stated objection is an assignment requirement, not a local error."""
    import re
    explanation=issue["explanation"].lower()
    valid=re.search(r"грамматически\s+(?:верн\w*|правильн\w*|корректн\w*)",explanation)
    task=re.search(r"(?:в\s+задании\s+требу\w*|требован\w*\s+задани\w*|по\s+условию\s+задани\w*|не\s+использует\s+(?:required|требуем\w*))",explanation)
    actual=re.search(r"искажает\s+(?:смысл|значение)|неверн\w+\s+(?:значени\w*|согласован\w*|окончани\w*)",explanation)
    return bool(valid and task and not actual)

def optional_that_only_edit(issue):
    """Conservative local rule for unambiguously licensed complementizers.

    Accept only a narrow family of overt-subject finite clauses after common
    reporting/mental-state verbs; all other edits remain model-assessed.
    This does NOT verify general correctness of either sentence.
    """
    import re
    def words(value):
        return re.findall(r"[a-z]+(?:'[a-z]+)?|[^\w\s]",value.lower().replace("__","").replace("’","'"))
    a,b=words(issue["quote"]),words(issue["correction"])
    short,long=(a,b) if len(a)<len(b) else (b,a)
    if len(long)!=len(short)+1:return False
    for i,word in enumerate(long):
        if word!="that" or long[:i]+long[i+1:]!=short or i==0 or i+2>=len(long):continue
        if long[i-1] not in {"show","shows","showed","say","says","said","think","thinks","thought","believe","believes","believed","know","knows","knew","hope","hopes","hoped","explain","explains","explained","report","reports","reported"}:continue
        if long[i+1] not in {"i","you","he","she","we","they","it"}:continue
        if long[i+2] not in {"am","is","are","was","were","have","has","had","will","would","can","could","should","may","might","must","do","does","did"}:continue
        return True
    return False


def contradicted_never_claim(issue):
    """Reject the narrow factual contradiction that a quote contains never
    together with redundant not when that quoted clause contains no never.
    Scope: explicit never + redundant/additional not rationale, not general
    grammar or a judgement that the whole response is correct.
    """
    import re
    explanation=issue["explanation"].lower()
    rule=issue["rule"].lower()
    quote=issue["quote"].lower().replace("__","").replace("’","'")
    if not re.search(r"\bnever\b",explanation+" "+rule) or re.search(r"\bnever\b",quote):return False
    if not re.search(r"\b(?:have|has)\s+not\b|\b(?:haven't|hasn't)\b",quote):return False
    if not re.search(r"\byet\b",quote):return False
    return bool(re.search(r"\b(?:redundant|additional|extra)\s+not\b|(?:лишн\w*|избыточн\w*|дополнительн\w*)\s+(?:отрицани\w*|not\b)|(?:двойн\w*)\s+отрицани\w*",explanation))


def unlicensed_temporal_negation_edit(issue):
    """Reject a meaning-changing swap, not a grammar grade.
    Not-yet means an expected action has not occurred by now; never means
    no occurrence. These are not interchangeable grammar corrections.
    Only reject swaps with the same surrounding lexical content and an
    explicit perfect auxiliary, leaving other errors for the model.
    """
    import re
    def words(value):
        s=value.lower().replace("__","").replace("’","'")
        s=re.sub(r"\b(have|has)n't\b",r"\1 not",s)
        return re.findall(r"[a-z]+(?:'[a-z]+)?|[^\w\s]",s)
    a,b=words(issue["quote"]),words(issue["correction"])
    # Do not silently normalize or alter the actual learner submission.
    def strip_variant(seq):
        for i in range(len(seq)-1):
            if seq[i] not in ("have","has"):continue
            if seq[i+1]=="not" and seq.count("not")==1 and "never" not in seq and seq.count("yet")==1:
                return "not-yet",seq[:i+1]+[x for j,x in enumerate(seq[i+1:],i+1) if j!=i+1 and x!="yet"]
            if seq[i+1]=="never" and seq.count("never")==1 and "not" not in seq and seq.count("yet")<=1:
                return "never",seq[:i+1]+[x for j,x in enumerate(seq[i+1:],i+1) if j!=i+1 and x!="yet"]
        return None,seq
    ak,aw=strip_variant(a);bk,bw=strip_variant(b)
    return bool(ak and bk and ak!=bk and aw==bw)


def expand_reconstructed_assessment(raw, schema, response):
    """Render a relevant answer using only validated literal corrections.

    The model still owns relevance, scores and specific corrections. Never
    infer correctness, change a criterion, or create a missing task answer.
    Only relevant responses may omit the redundant full-text rewrite by
    returning an empty string in the existing improved_version field.
    Unrelated/meaningless responses may omit the display example. No invented answer.
    """
    if not isinstance(raw, dict):
        return expand_assessment(raw, schema, response)
    if raw.get("task_relevance") == "none":
        # Do not force a second generative task or discard valid assessment.
        # Only the display field may be exactly empty. All other fields,
        # exact evidence and the existing relevance score gate stay intact.
        return expand_assessment(raw, schema, response, empty_example=True)
    if raw.get("task_relevance") not in ("partial", "complete"):
        return expand_assessment(raw, schema, response)
    original = raw.get("improved_version")
    if not isinstance(original, str) or len(original) > 12000:
        raise ValueError("assessment.improved_version: invalid text")
    if "improved_version" not in raw:
        raise ValueError("assessment: missing required fields")
    # Validate all model-produced fields and issue evidence before deriving
    # the display text. A redundant rewrite is not a score-bearing field.
    copy_raw = copy.deepcopy(raw)
    copy_raw["improved_version"] = response
    validate_assessment(copy_raw, schema, response)
    spans = []
    for issue in copy_raw["issues"]:
        q = issue["quote"]
        start = response.find(q)
        if start < 0 or response.find(q, start + 1) != -1:
            raise ValueError("Ambiguous correction span")
        end = start + len(q)
        if any(start < prev_end and prev_start < end for prev_start, prev_end, _ in spans):
            raise ValueError("Overlapping correction spans")
        spans.append((start, end, issue["correction"]))
    improved = response
    for start, end, corrected in sorted(spans, reverse=True):
        improved = improved[:start] + corrected + improved[end:]
    copy_raw["improved_version"] = improved
    result = expand_assessment(copy_raw, schema, response)
    if result["task_fulfilment"] < 4:
        result["next_step"] += " Вариант показывает только языковые исправления; недостающие части задания дополни самостоятельно."
    return result
