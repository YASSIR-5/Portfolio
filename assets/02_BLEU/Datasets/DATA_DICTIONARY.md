# Synthetic data provenance

DEMO_DATA.json extracts fictional Lin telemetry from the exact repository seed. Raw series represent 15-minute observations in the last day; hourly/daily series expose mean/min/max arrays where available. Heart rate uses BPM; radiation dose rate uses µSv/h; sleep duration uses hours. Do not compare dose rate directly to cumulative dose. Sleep values are repeated across source samples; show one daily duration rather than implying many sleep events.

The source CSV is simulated, with NASA aggregate results and methodological metadata added as enrichment. No real individual astronaut measurements or private medical data were collected for this package. Seeded streaks, badges and challenges are demonstration state, not observed participant adherence. A completed check-in updates shared backend state; memory resets on restart. UI animation may interpolate points visually, but must not invent clinical meaning or call the data live sensor telemetry.


Daily wellbeing ratings in DEMO_DATA.json are explicitly new portfolio-only illustrative inputs on an arbitrary 1–5 scale. They are separate from seeded application telemetry and do not establish that BLEU collected or validated these survey scores. SCRIPTED_CHECK_IN_EXAMPLE.json stores an actual freshly exercised fallback conversation/report, not an LLM inference. ALERT_RULES.json documents implemented demo thresholds/reminders. Before/after session captures show a legitimate streak update (0 to 1), which should remain distinct in interactive replay.
