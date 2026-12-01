# Speakbase Local AI Engine

This optional service provides free, local feedback for open Writing and Speaking responses. It does not call a paid AI API.

## Models and privacy

- Writing and Interview content/language feedback: Qwen3 4B Instruct through Ollama (Apache 2.0 model licence).
- Pronunciation, transcription and prosody: OpenPronounce 1.1.0, running locally on CPU (AGPL-3.0-or-later).
- The Compose file selects OpenPronounce's distilled 123 MB English read-speech phone model; free-speech transcription still downloads its 1.2 GB Wav2Vec2 model. Qwen3 4B Instruct is about 2.5 GB. Expect roughly 4 to 5 GB of first-time downloads, including containers and dependencies. Since package 33 the base Compose file uses CPU mode by default; optional NVIDIA GPU acceleration requires the explicit GPU override. The current development PC has a GTX 1660 SUPER with 6 GB VRAM and 16 GB system RAM, so keep other heavy applications closed during first model load.
- The service binds to localhost. Recordings are analysed on this computer and are not sent to a commercial AI API. `OPENPRONOUNCE_TTS=piper` prevents the default Google speech-synthesis request for a reference voice.
- The API is protected by a random local token. The token is stored in the browser on that device only and is not synced to Supabase.

## Licence note

The AI service in this folder is licensed under AGPL-3.0-or-later because it uses OpenPronounce. The Speakbase repository is currently public, so the service source is available to people who use it over the network. Keep the AI-engine source publicly available while using this dependency. If the repository becomes private or the service is distributed as a closed-source product, replace OpenPronounce with a permissively licensed alternative or obtain the appropriate commercial licence. Qwen3 model weights are Apache 2.0. See `THIRD_PARTY_NOTICES.md` for the optional Piper TTS component.

## Accuracy limits

- Writing and Interview language estimates come from a general local language model, not an ETS-trained or ETS-calibrated model. The 0 to 5 value is a practice estimate, not an official score or a TOEFL section-band prediction.
- OpenPronounce evaluates sounds, fluency and prosody. Its published human-rater validation is based on Mandarin-accented English read sentences; it is not calibrated specifically for Russian-accented learners or spontaneous TOEFL interviews. Treat interview pronunciation indicators as experimental hints.
- The model may confuse accent-related differences with microphone noise or recognition errors. Always listen to the recording before treating a flagged word as a mistake.
- A recording marked `reliable: false` receives no score. The interface shows the reason and any useful word-level feedback instead.

## Requirements

- Docker Desktop for Windows, started before use.
- About 4 to 5 GB of one-time downloads.
- At least 16 GB RAM recommended. CPU inference works; a compatible GPU may improve speed.

## First setup

From this directory, run in PowerShell:

~~~powershell
.\setup-ai.ps1
~~~

The script starts Docker Compose in CPU mode by default, creates a private random access token in `.env`, and downloads `qwen3:4b-instruct`. For a supported GPU use `./setup-ai.ps1 -Gpu`. For subsequent GPU container commands include `-f docker-compose.yml -f docker-compose.gpu.yml` to preserve the same configuration. OpenPronounce downloads its speech models and the offline Piper voice on the first pronunciation assessment.

Check the connection from Speakbase: open AI settings, enter the local address and token from `.env`, and choose **Check connection**. The health endpoint requires the token header. To check it from PowerShell:

~~~powershell
$token = (Get-Content .env | Where-Object { $_ -like 'SPEAKBASE_AI_TOKEN=*' }) -replace '^SPEAKBASE_AI_TOKEN=', ''
Invoke-RestMethod http://127.0.0.1:8765/health -Headers @{ 'X-Speakbase-Token' = $token }
~~~

## Using from a phone

The service is not exposed directly to the local network. To use it from the GitHub Pages site on a phone, a secure HTTPS tunnel is required. Start the optional tunnel with `docker compose --profile phone up -d cloudflared`, then read its URL with `docker compose logs -f cloudflared`. A free temporary Cloudflare Quick Tunnel provides a `trycloudflare.com` URL without an account or domain. The URL changes when the tunnel restarts; anyone who knows it can reach the token-protected API, so keep the API token secret. The audio travels through Cloudflare's relay to your computer, but is not sent to an AI provider or stored by Speakbase in Cloudflare. Stop it with `docker compose stop cloudflared`. Do not forward ports 8765 or 11434 directly to the public internet.

## Scoring

- Write an Email and Academic Discussion: 0 to 5 practice estimate with task fulfilment, elaboration, organisation/register, grammar and vocabulary feedback.
- Take an Interview: 0 to 5 content/language practice estimate. OpenPronounce acoustic indicators are displayed separately and are experimental for spontaneous speech.
- Listen and Repeat: heuristic 0 to 5 estimate combining exact word match and local pronunciation accuracy. It is not an ETS score.
- The service does not calculate TOEFL section bands (1 to 6) or predict an official result.

### Open-response validation (package 12)

- Language feedback is requested in Russian, with verbatim English quotations and corrections in English. A zero task-fulfilment/relevance/task-response criterion forces the overall practice estimate to zero. This is a local formative policy, not an ETS scoring conversion. Model judgement and correction quality still require human validation.
- Listen and Repeat now returns normalized word alignment (missing, extra and substituted words) and exactness. Capitalization, punctuation and straight/curly apostrophes are normalized. Alignment is a text comparison, not proof of a pronunciation error; transcription errors can affect it. No matching words receive no acoustic credit. The combined heuristic is capped by text exactness. Blank/nonword transcripts and absent reference words are rejected; unreliable audio or missing repeat accuracy receives no score. Text-only review never claims acoustic assessment.
- The browser verifies the task type, required criteria, score ranges, and issue quotes against the saved answer or returned transcript. A failed repeat review retains the previous successful review. Existing stored historical assessments are not recalculated. Update both the local engine and web client from the same package; older service responses may be rejected.
- Tests use model and browser API doubles. Real Ollama/OpenPronounce inference, microphone permissions, mobile recording, and model calibration are not established by these tests.

## Phone preview (package 32)

The local synthetic preview has no cloud connection, and the real-account desktop server on port 4174 is loopback-only. Do not expose it through the old preview tunnel or relax its host/allowlist guards. Real mobile acceptance requires a separately approved HTTPS staging build or a published release. Configure the exact staging origin in Supabase Auth Redirect URLs and the private AI CORS list only after approval. Keep the optional AI HTTPS tunnel separate and token-protected; never expose ports 8765 or 11434 directly. See `../RELEASE-ACCEPTANCE32.md`.

## Speaking practice rubric v2 (package 29)

The completed exam review now supports an explicit one-click sequential evaluation of saved Speaking responses, with individual retries. `speaking-practice-2` requests five independent interview content/language criteria, a deterministic capped 0–5 practice estimate, and experimental acoustic measurements only when audio exists. Update the engine and static client together (`docker compose up -d --build ai-engine` in this directory). Historic responses and non-exam tasks retain their earlier rubric unless their version requests v2. The mock contract tests do not establish the model's actual accuracy.

With the real engine started, set the existing local token in `SPEAKBASE_AI_TOKEN` and run `python speaking_acceptance.py > speaking-acceptance.jsonl`. The 27 synthetic text cases cover seven interview functions (strong example, alternative response and off-topic response) and three repetition references (exact and missing-word versions). The threshold checks are screening tests, not ETS calibration; review all feedback manually. Record real audio separately and compare transcript, acoustics and independent instructor judgement. See `../SPEAKING29-AUDIO.md` and `../qa/speaking29-difficulty-pilot.csv`.

## Package 32 local acceptance

`START-ACCOUNT-PREVIEW.cmd` starts the actual client on `http://127.0.0.1:4174`. Add this exact origin to the existing private `SPEAKBASE_CORS_ORIGINS` list and recreate the AI container. The synthetic server on port 4173 intentionally blocks AI and Supabase. The new account preview is loopback-only, and the old phone-preview tunnel must not be used to expose it. See `../RELEASE-ACCEPTANCE32.md` for the step-by-step sequence and limitations.

## Package 33 unified real-model screening

Run `./run-acceptance.ps1` after the service and its model are ready. `-Suite writing`, `-Suite grammar` and `-Suite speaking` select smaller runs. This sends only synthetic examples to the token-protected loopback endpoint and saves a new private JSONL under `acceptance-logs/`; it does not overwrite prior logs or send account data. A health failure or a transport failure cannot produce a passing summary. Redirects and HTTP proxies are disabled in the Python runner. The 112 cases include 48 current bank Writing models, 12 additional Writing contrasts, 25 grammar cases and 27 Speaking text cases. The full model must be running; this is not a mock test. All feedback must be reviewed manually, including exact quotes, false corrections, completeness and language of feedback. No audio is assessed by these 112 cases.

Writing new results carry `writing-practice-2`: the estimate is the rounded mean of five criteria, capped by task fulfilment or relevance. The cap and rounding are local teaching choices, not an ETS conversion. Previously stored results are unchanged. The updated browser verifies this relationship for the new version.

## Text-only availability and real-model screening

Speech components load on the first audio assessment. Missing speech dependencies produce an explicit unavailable response without disabling Grammar, Writing or transcript-only Speaking. This is not a fallback pronunciation score. `screen_real_text.py` selects six existing synthetic contrasts and exercises the real localhost API with Ollama; it does not use any user answers. The integration CI job downloads the public Qwen model on a disposable runner. It records model digests and results for human review, never a personal token. Audio and full 112-case acceptance remain separate.

## Real speech acceptance and concurrency

The speech model has a single non-blocking inference slot; concurrent recordings receive an explicit retryable 429, rather than starting another model instance. The synthetic audio screening uses a versioned original recording, a mismatching reference, silence and corrupt WAV. `screen_real_speech.py` checks the real local service (not mocked), and does not establish accent calibration. The full real text workflow runs Grammar, Writing and Speaking text independently against the public local model and preserves synthetic evidence. Human review of scoring remains mandatory.

## Bounded model recovery

One language inference slot covers all text tasks (including the language portion of Speaking). Busy returns HTTP 429; service/timeouts return 503 without automatic repeated workload. Invalid structured output may be regenerated once within a 230-second budget; a second invalid response is rejected with 502 and no invented score. The synthetic acceptance runner can resume the missing cases from a prior same-suite JSONL with `--remaining-from`, and continues after individual 422/502 rejections while still failing the release gate. Successful previous cases are preserved separately.

## Bounded desktop diagnostic configuration (not release model approval)

The default Compose profile now stops automatic service restart, uses a 4-vCPU/6-GiB limit for Ollama and 2-vCPU/3-GiB limit for the AI/speech container, one loaded local model and one parallel inference, a 4K context, a short queue, and 30 seconds model residency after a response. The app explicitly passes that residency setting because the API parameter overrides Ollama's server default. Speech inference shares the heavy-work lock with language inference; concurrent work can receive a retryable 429. No cloud model API, no per-request charges. The smaller default is still diagnostic and not qualified; no automatic upgrade to 8B/9B. These limits are conservative starting settings, not a guarantee of speed or GPU fit. Docker builds, Windows/WSL overhead, GPU allocation and temperatures are not bounded by the container memory setting. A larger model can fail cleanly or be too slow. The host precheck is read-only and refuses starting setup with insufficient free RAM/disk; no system settings are changed. Run `./check-ai-hardware.ps1` without arguments for diagnostics only. Stop the service using `docker compose --profile phone stop ai-engine ollama cloudflared`; volumes and existing models are preserved. For actual benchmark, first verify available memory, disk, cooling and the selected qualified model; monitor Task Manager and GPU telemetry during a single synthetic evaluation. Stop if unusual temperature, fan noise, stalls or resource pressure occur. Windows PC not currently reachable; no user hardware test or model installation performed. References: https://docs.ollama.com/faq and https://docs.docker.com/reference/compose-file/container-spec/.
