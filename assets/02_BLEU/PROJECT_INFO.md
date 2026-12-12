# BLEU / Project Team Pulsar

## Project and challenge

A collaborative five-person NASA Space Apps health and wellbeing prototype, described by the team as a 48-hour hackathon project. The official challenge is **Create Health Monitoring Software for Astronauts on Space Missions** ([challenge](https://www.spaceappschallenge.org/2026/challenges/health-monitoring-software/)). It addresses physical and psychological risks during long missions, monitoring burden, and separation from Earth support.

BLEU combines a health dashboard with a conversational companion: astronauts talk about their day instead of filling out a conventional check-in form; the prototype derives a structured summary, shows synthetic physical/mental indicators, and encourages consistent check-ins. Its purpose is supportive monitoring and wellbeing, not autonomous diagnosis or therapy.

## Team and individual contribution

Five people, confirmed by the user and PULSAR.pdf: Elian Marzari, Irmak Avci, Victor Delannoy, Adam Khalloufi, Yassir Ait Ali. The user states that they took charge of LLM integration and helped build the software and UI/UX. Yassir-attributed commits include dashboard/chart UI and Groq/voice/subtitle work; commits are supporting evidence, not proof of exclusive authorship. Other members' exact responsibilities and photo publication consent are unconfirmed. Describe the software as collaborative, never as a solo build.

## Implemented prototype in inspected source

- Astronaut and flight-surgeon sign-in, role-dependent visibility, crew overview and per-person metrics.
- Dashboard physical/mental views; shaded SVG body with drag rotation, metric history and synthetic monitoring status. The body is a projected illustration, not an anatomical 3D scan or WebGL mesh.
- Home heart-rate, radiation-dose-rate and sleep charts derived from the same data as metric detail pages.
- BLEU octopus entry, centered dimmed conversation overlay, keyboard/voice input, subtitles and microphone/sound controls.
- Browser speech recognition wake-word support with platform limitations and backup input paths; not guaranteed always-on/offline.
- Groq text-generation route with an existing deterministic fallback; optional transcription and Fish streaming TTS routes.
- Brief/deep check-ins, rule-based report assembly and session completion, simulated Earth follow-up.
- Crew-life daily streaks, prestige badges, shared challenge, encouragement, rituals, preferences and rewards.
- Rotating reminders and fixed-band status flags. These should not be described as LLM predictions.

Implementation evidence is not a claim that every external-service path was exercised during portfolio capture. See Documentation/VERIFICATION.md and Screenshots/CAPTURE_INDEX.json.

## Exact AI status

The active repository chat route uses Groq **openai/gpt-oss-20b**, temperature **0.5**, maximum completion tokens **600**, reasoning effort **low**, include_reasoning **false**, approximately five-second model deadline, and a 1,500-character final reply limit. It sends system instructions, selected current metric values/statuses, astronaut first name/mission day/time/check-in mode, four recent events and up to twelve recent messages, each truncated to 1,500 characters. It is inference-time prompting plus structured context. It does not fine-tune weights, use a vector database, or retrieve journal documents during each conversation.

Separately, the user reports **`ollama run qwen3.5:9b-q8_0`**, about **16 GB RAM**. The tag denotes the 9B model variant with Q8_0 quantization. No Ollama connector, Modelfile, training artifacts, benchmark or local runtime log was found in the inspected repository. Exact local temperature, context length, GPU, actual peak RAM and decoding parameters remain unknown. Do not equate reported memory use with a verified minimum requirement. See AI_ARCHITECTURE.json for the implemented and proposed paths.

Current speech routes use Groq **whisper-large-v3-turbo** for transcription and Fish **s2.1-pro-free** with voice reference **933563129e564b19a115bedd57b7406a**, chunk length 100, low latency and speed 1.12. Browser speech synthesis is a fallback. These are remote services or browser-dependent features; the full stack is not offline. Legacy Fish live-session code constructs richer context but is not the normal current chat path.

## Stack and storage

Next.js/React/TypeScript, Tailwind CSS, Recharts, Lucide icons; Python FastAPI, Pydantic, Uvicorn and httpx; optional Fish client package; Node-based rendering scripts and Python ETL. Exact declared and lockfile-resolved frontend versions are in Documentation/TECH_STACK.json. Backend requirements are lower bounds, not a reproducible lockfile. JSON telemetry and account seeds reside on disk; demo sessions, reports and crew-life changes are in server memory and reset on restart. No production database, actual wearables ingestion or genuine spacecraft telemetry was established.

## Research and limitations

NASA aggregate findings and metadata enrich a simulated CSV. They are not real measurements of the fictional astronauts. OSD-575 contributes metadata, not imported individual blood-panel readings. Fixed bands are demonstration rules and not clinical advice. Baseline comparisons are calculations, not a trained predictive model.

The app has not been validated for spaceflight, disconnected operation, clinical outcomes, emergency care, hardware energy/thermal limits or privacy regulation. Public demo hosting is unverified. Local AI would reduce communication dependence, but STT/TTS must also be replaced to claim offline operation. See Research/SOURCES.json and Documentation/FEATURE_MATRIX.json.

Repository commit inspected: [fefcfdaa8fea41bdb1a41cca6447428302643e5f](https://github.com/kha-adam/nasa-health/tree/fefcfdaa8fea41bdb1a41cca6447428302643e5f).
