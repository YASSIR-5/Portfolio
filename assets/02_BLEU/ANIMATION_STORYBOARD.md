# BLEU scroll experience — build brief

## 1. Orbital introduction

Assets: Research/NASA/, Branding/mascot-idle.svg, Branding/PALETTE.json

Behaviour: Slow Earth drift, restrained orbital lines; reveal BLEU title and compact mission caption. Avoid fake flight UI claims.

Content: Five-person NASA Space Apps prototype for astronaut health and wellbeing.

Interaction: Continue / skip intro; no autoplay audio.

## 2. 48-hour team sprint

Assets: HACKATHON_TIMELINE.json, Presentation/slides-contact-sheet.jpg

Behaviour: Countdown from 48h as storytelling framing; reveal timestamped commit milestones without assigning invented hour marks to brainstorming.

Content: Team-described 48-hour event; observed repository code window about 27 hours.

Interaction: Scrub actual commit timeline; distinguish unknown event times.

## 3. The wellbeing challenge

Assets: Research/SOURCES.json, Presentation/slide-01.png

Behaviour: Three short layers: isolation, monitoring load, communication separation. Numbers appear only with source citations.

Content: Research supports mission stressors; BLEU outcomes were not clinically tested.

Interaction: Open source cards and aggregate sleep evidence.

## 4. Reveal the application

Assets: Screenshots/01-dashboard-desktop.png, Screenshots/01-dashboard-mobile.png, Videos/application-walkthrough.mp4

Behaviour: Orbital frame resolves into the real UI; octopus transitions from bottom corner into centered assistant crop.

Content: Fresh local reproduction of repository app with synthetic data.

Interaction: Switch desktop/mobile; launch labelled silent recording.

## 5. Health signals in context

Assets: DEMO_DATA.json, Screenshots/03-heart-rate-desktop.png, Screenshots/04-radiation-desktop.png, Screenshots/05-sleep-desktop.png

Behaviour: Draw actual series on scroll; preserve time/value scales, show SYNTHETIC DATA throughout.

Content: Heart rate BPM, dose rate µSv/h, sleep h. Demo bands are not clinical recommendations.

Interaction: Hover original data points; switch metric and time aggregation; no diagnostic score.

## 6. AI engineering choices

Assets: AI_ARCHITECTURE.json, Architecture/01-current-inference-pipeline.svg, Architecture/02-proposed-local-architecture.svg

Behaviour: Animate current remote path first. Dashed local path appears only when the user selects the separate local direction.

Content: Current Groq prompting/context; user-reported Ollama Qwen model. No fine-tuning evidence.

Interaction: Toggle implemented / proposed; inspect payload fields and service boundaries.

## 7. A reason to return

Assets: Screenshots/06-crew-life-desktop.png, DEMO_DATA.json, Branding/mascot-happy.svg

Behaviour: Highlight seeded streak and badge progression, then shared challenge. Do not inflate engagement outcomes.

Content: Gamification is functional demo state, not measured adherence improvement.

Interaction: Replay a labelled illustrative check-in completion; reset to repository seed.

## 8. The team and demonstration

Assets: Presentation/PULSAR-original.pdf, Presentation/original-submission-1080p.mp4, Documentation/EVIDENCE_LEDGER.json

Behaviour: Quiet end frame with team credit, individual role, repo and verified demo availability.

Content: User led LLM integration and contributed software/UIUX; collaborative five-person project.

Interaction: Watch presentation after click; read contribution and limitations; no broken public demo button.

## Global constraints

Design direction: orbital, cinematic, mission-control inspired; a deep navy surrounding frame and restrained cyan accents can frame the original glacier UI. This portfolio treatment must not be presented as a screenshot of the hackathon application. Keep text concise, use actual source media and avoid stock/AI astronauts as stand-ins for the team.

Use the manifest as the source of truth for available media. No placeholder should silently become factual content. Prefer source SVG and JSON for interactive visuals; raster screenshots document actual UI. Load hero images first, defer video and long chart series, and provide reduced-motion static equivalents. Countdown is narrative framing, not a timed reconstruction. Do not autoplay uncleared presentation music. Keep synthetic-data and implementation-status labels visible in interactive demonstrations.
