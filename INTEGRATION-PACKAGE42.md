# Package 42 integration — NOT READY TO DEPLOY

All 41 HTML entry assets have been recovered byte-for-byte, including cloud.js and the full grammar curriculum. All 79 public static resources are present, including 34 SpeakBase-authored PDFs and 3 CSVs. The original 968 audio assets are unchanged and verified. Nine offline regression suites pass on the integration branch. Real accounts and data synchronization have not been tested.

The separate Speaking29 review workflow may generate 96 new synthetic recordings on a standard public-repository runner, with no paid API or model upload. It pins the public-domain-training LJSpeech voice from rhasspy/piper-voices commit 0c9c5d340496a47205a799eb046aab69334a88e9 and verifies model/config checksums. Candidate recordings and a listening checklist are saved only to review/speaking29-audio; no change to main or Pages. The humanListeningReview field must remain pending until all recordings are listened to and approved. Do not merge candidate audio automatically.

Pages refuses deployment unless running on main and this marker is absent. Do not remove the marker until remaining editable sources, release tests, audio listening acceptance, two real accounts, microphone/storage, AI and user visual acceptance are complete. No private source PDF, CSV, credentials or account data was imported in this step.
