"""Run manually against a real local SpeakBase service. No mocks, no account writes."""
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen

# Correct and alternative responses meet the explicit instruction. The third entry
# deliberately damages the target construction while retaining the same meaning.
CASES = {
    ("A1-05", "E5"): (
        "My sister reads every evening.",
        "Before breakfast, my neighbour usually swims.",
        "My sister usually is read before breakfast."),
    ("A2-05", "W1"): (
        "Have you ever __taken__ a coding course? Yes, I have. I have never __written__ a mobile app. I have just __finished__ my first website. I have already __shown__ it to my tutor. I have not __tested__ it on my phone yet. I have __been__ to the lab twice, so I know how to test it now.",
        "Have you ever __given__ a presentation? Yes, I have. I have just __given__ my first talk in English. I have already __received__ feedback. I have never __spoken__ to such a large group before. I have not __seen__ the recording yet. My tutor has __gone__ to the office to get it, so I can review it soon.",
        "Have you ever __took__ a coding course? Yes, I have. I have never __wrote__ an app."),
    ("B1-01", "W1"): (
        "I have been studying for two hours. I have been preparing since Monday. My hands are dusty because I have been writing on the board. How long have you been revising? I have finished six exercises. The continuous forms describe duration or visible evidence of activity; the simple form counts finished tasks.",
        "For a week I have been reviewing my notes. I have been working with Jo since Tuesday. The scattered flashcards show we have been practising vocabulary. How long have we been preparing together? We have completed four tests. Continuous highlights the process, while simple reports a completed total.",
        "I have been study for two hours. How long have you been revise? I have finish six tasks."),
    ("B2-05", "W1"): (
        "Nina asked me not to call anyone. She admitted making a mistake and asked where we were meeting.",
        "He asked us not to phone anybody, admitted that he had been mistaken, and asked where the meeting would take place.",
        "She asked me not call anyone. She admitted making a mistake and asked where were we meeting."),
    ("C1-12", "W1"): (
        "Dear Ms Green, I remember filing the invoices yesterday, but I forgot to send the summary you assigned me. I will remember to send it today. The coordinator allowed me to use her laptop so I could finish it. Best, Alex",
        "Dear Dr Shah, I remember checking the figures, but I forgot to attach the table you requested. I must remember to include it when I resend the report. My supervisor let me reopen the file this morning. Regards, Jo",
        "Dear Ms Green, I remember filing the report, but I forgot to send it. I must remember sending it tomorrow. My manager let me to resend it."),
}


def run():
    token = os.environ["SPEAKBASE_AI_TOKEN"]
    catalog = json.loads(Path(__file__).with_name("grammar-catalog.json").read_text(encoding="utf-8"))
    failures = 0
    for (lesson, item), answers in CASES.items():
        for kind, answer in zip(("correct", "alternative", "error", "nonsense", "off_topic"),
                                (*answers, "Blorple zib glazzle.", "Aluminium melts at about 660 degrees Celsius.")):
            payload = dict(lesson_id=lesson, item_id=item, prompt=catalog[lesson]["items"][item]["prompt"], response=answer)
            req = Request("http://127.0.0.1:8765/api/grammar-review/item", json.dumps(payload).encode(),
                          headers={"Content-Type": "application/json", "X-Speakbase-Token": token})
            with urlopen(req, timeout=260) as reply:
                review = json.load(reply)
            if kind in ("correct", "alternative"):
                ok = review["task_fulfilment"] >= 4 and review["target_control"] >= 4 and not review["issues"]
            elif kind == "error":
                ok = bool(review["issues"]) and review["target_control"] < 5
            else:
                ok = review["task_fulfilment"] == 0
            failures += not ok
            print(json.dumps(dict(case=kind, lesson=lesson, passed=ok, answer=answer, review=review), ensure_ascii=False), flush=True)
    return failures


if __name__ == "__main__":
    raise SystemExit(bool(run()))
