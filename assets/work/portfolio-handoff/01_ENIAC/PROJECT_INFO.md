# ENIAC desk robot

**Builder** Yassir Ait Ali  
**Repository** [YASSIR-5/Eniac-desk-robot](https://github.com/YASSIR-5/Eniac-desk-robot)  
**Evidence snapshot** Local v2.7 working tree inspected on 10 December 2026. Git baseline c714a1c. Music, controller and several face assets include local changes.

## Objective

Build a physical desk assistant with an expressive screen that reacts to its state, wakes on a spoken keyword, answers questions by voice and supports desk tasks such as a timer and Pomodoro session.

## Timeline

| Date | Milestone | Evidence |
| --- | --- | --- |
| 27 June 2026 | Project structure in Git | 097eba5 |
| 4–23 July 2026 | Screen text work | bb9f61d, 4e3fdeb |
| 28 July 2026 | Dated Fusion project archive | ENIAC_Project.f3z |
| 9–10 August 2026 | Wake-word trial and state-machine update | 0283a79, 42d3e92 |
| 14–28 August 2026 | V1 milestone and current source reorganization | e247d8f, d1f0d87, c714a1c |
| August 2026 | Physical LCD bench test with countdown readout visible | Bench_Display_Countdown.jpg |
| 22 November 2026 | Newer enclosure design and print meshes found | Native V3 file and print folder dates |
| 10 December 2026 | Local code snapshot includes search, music queue and DJ flow | Local controller, playback modules and Groq client |

## Hardware

| Item | Supported description | Evidence |
| --- | --- | --- |
| Raspberry Pi 3 Model A+ | Main application computer | Project hardware documentation and matching reference STEP |
| LCD | 2.8-inch ILI9341 TFT, native 240 × 320 SPI display. Runtime draws landscape 320 × 240 with a 90° driver setting. | Face renderer and physical bench photo |
| USB microphone | Device name USB PnP Sound Device. Application captures at 48 kHz. | Audio code and original inventory. Exact capsule and placement pending. |
| Speaker | 4 Ω, 3 W mini speaker reference model | Installed speaker and amplifier topology need verification. |
| Enclosure | Main body, bottom tray and rear panel in the latest found print meshes | Extents and frame in COMPONENTS.json. Finish and final fit need prototype check. |
| Power and storage | 5 V / 3.5 A adapter, micro-USB cable and 16 GB microSD listed in the early build inventory | Installed configuration pending. |

## Verified software stack

| Layer | Current implementation |
| --- | --- |
| OS and runtime | Linux/Pi-oriented Python package, systemd example and main.py entry point |
| Wake and capture | OpenWakeWord ONNX, sounddevice, NumPy and SciPy |
| Transcription | Groq Whisper large v3, 16 kHz WAV, segment-confidence filtering |
| Conversation | Groq GPT-OSS 20B / 120B paths, browser search and validated music tool results |
| Speech | edge-tts 7.3.1, Ava Multilingual, streamed MP3 to mpg123 |
| Display | Pillow, Adafruit Blinka and CircuitPython RGB Display / ILI9341 |
| Playback | yt-dlp, mpv over private JSON IPC, ALSA, SQLite and bounded audio cache |

## Implemented in code

- Startup face montage and sound, idle blinking, sleep and self-wake, listening, thinking, searching, speaking and music display.
- On-device wake word. The default uses “Hey Jarvis”. A separate “Hey ENIAC” model also exists. Confirm which is active on the physical demo.
- Local VAD, remote transcription, conversation and web lookup, and streamed speech.
- Deterministic clock, timer, Pomodoro and voice shutdown. The normal timer uses the shared Time.png HH:MM display path. Some utility art is available only in the backup.
- Music control, queueing, track history and replay, cache and DJ recommendation flow. These routes were verified in source. Their behavior on the current Pi needs a filmed test.

## Engineering decisions and challenges

- Wake recognition and utterance capture share a USB input. Exclusive ownership and explicit handoff keep the streams from competing.
- Interaction generations and stop events prevent abandoned STT, chat and speech tasks from repainting the display. Voice interruption works where wake listening is armed.
- Local commands avoid a chat model round trip. Command audio still goes through remote STT, and speech synthesis remains network-backed.
- The display draws sprites and overlays through Pillow and the ILI9341 driver. The controller issues display commands and the renderer manages animation ticks.
- Speech and music run in separate local players. Music tracks can stream while caching, and the queue can prepare upcoming tracks.
- Enclosure previews and print revisions show iteration on screen fit, mounts, access and ventilation. Verify physical outcomes before claiming improved fit or acoustics.

## Individual contribution

Yassir describes ENIAC as his personal hardware and software build. Portfolio copy can credit the concept, prototype integration and iterative development to Yassir. The project reuses libraries, cloud models and third-party CAD references. Confirm rights for externally sourced CAD, art and sounds before publication.

## Limitations and future work

The current setup depends on network access for transcription, chat, speech generation and uncached music resolution. Local utilities and wake inference run on the Pi. No measured latency, WER, power draw, acoustic performance or reliability results were supplied. A general-purpose local LLM, local speech fallback, camera and vision, movement, and messaging/calendar integrations are future directions. Earlier planning documents mention Piper and other model names. The current runtime uses the stack listed above.

## November Fusion verification

The November 8 assembly contains CAD occurrences for the Pi, LCD and speaker with recorded transforms. The original view hides these parts. Eight loose screen posts appear outside the enclosure as print-ready solids. The microphone and audio output interface do not appear in this assembly tree. Use the historical electronics model and exact source occurrence matrices as design evidence.
