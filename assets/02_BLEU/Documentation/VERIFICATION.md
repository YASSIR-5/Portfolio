# Verification — 10 December 2026

Inspected the full public repository clone at the commit in PROJECT_INFO.md and compared documentation with implementation, team presentation, user statements and a selectively read planning document.

## Runtime and source checks

- Backend: `PYTHONPATH=backend .venv/Scripts/python.exe -m pytest backend/tests -q` — **57 passed**, one Starlette/httpx deprecation warning, 88.67 seconds. The initial attempt omitted PYTHONPATH and failed test collection; corrected invocation passed. Tests are repository tests, not clinical or external-service certification.
- Frontend: `npx tsc --noEmit` — passed.
- Default Next Turbopack development startup failed Google-font module resolution. Running the same source with `next dev --webpack` worked. No app source was modified for capture; git status remained clean.
- Desktop Chrome local reproduction: sign-in; physical and mental dashboard; heart-rate, radiation and sleep details; crew-life and reports; reminders; export dialog; assistant keyboard turn; explicit session completion and generated report. Flight surgeon routes to `/crew`. Synthetic data only.
- Captured desktop at 1920 × 1080 with 1.5 pixel ratio (2880px image width) and mobile viewport at 390 × 844 with 2 pixel ratio (780px image width). Some screens use full-page captures. Mobile is viewport emulation, not proof on a physical phone; the OS keyboard is not emulated.
- Main capture session recorded zero JavaScript page errors. This is a sampled UI walkthrough, not proof that every possible interaction is defect-free.
- No cloud credentials loaded. Captured assistant replies report `reply_source: offline`, the app's deterministic fallback. That term does not mean the complete app's speech stack is guaranteed offline. No Groq/Fish service calls, real microphone/wake-word reliability tests, privacy penetration test or physical device test were performed for this package.

## Asset checks

JSON files parsed, SVGs parsed, raster images inspected/decoded, manifest hashes recorded. Silent MP4 derivatives remove audio and use H.264/yuv420p with fast-start metadata. Original PDF rendered to six slide images; original media copied separately. NASA images include API metadata and credits. Secrets/account stores and commercial music files are excluded. Remaining rights and evidence gaps are in MISSING_ASSETS.md.
