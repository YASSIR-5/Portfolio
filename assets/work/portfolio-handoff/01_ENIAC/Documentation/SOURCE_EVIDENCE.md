# Evidence and verification

| Claim | Working-tree path |
| --- | --- |
| Entrypoint, signals and lifecycle | main.py |
| Routing, wake interruption, generation guards and display commands | eniac/app/controller.py |
| Face enum | eniac/models.py |
| GPIO, sprite names, animation, clock and music UI | eniac/display/face_display.py |
| Wake input and local inference | eniac/audio/wake_word.py |
| VAD capture and input rate | eniac/audio/microphone.py |
| Whisper, GPT-OSS, search, music tool and recommendations | eniac/brain/groq_client.py |
| Voice playback and effects | eniac/audio/tts.py |
| Time, timer and Pomodoro | eniac/commands/local.py, eniac/services/utilities.py |
| Local music control grammar | eniac/commands/music.py |
| Queue, DJ, playback and history | eniac/audio/music_session.py, eniac/audio/music.py, eniac/audio/music_library.py |
| Stack declarations and defaults | requirements.txt, pyproject.toml, eniac/config.py |

Static verification covers the inspected local code. Operating status of network services and playback on this unit requires live testing.

## Hardware wiring evidence

The driver selects board.SPI(), CE0, D24 and D25. Original notes list MOSI GPIO10/header 19, SCLK GPIO11/header 23, CE0 GPIO8/header 24, DC GPIO24/header 18 and RESET GPIO25/header 22. Confirm power, ground, backlight, output DAC/amp and routing from the assembled unit before publishing a physical schematic.

## CAD and media provenance

- ENIAC_Project.f3z is the July linked-project archive. The November native F3D designs came from Fusion’s local cache.
- Enclosure_V4 labels source STLs from Mesh_File4. Fusion’s more recent design is named ENIAC V3. The labels identify different artifacts.
- The native V3 embedded preview depicts the enclosure. The standalone PCB and speaker STEP references do not establish occurrence transforms or which parts are installed.
- The enclosure preview uses original triangle coordinates in a shared frame. It removes zero-area triangles, indexes duplicate position/normal pairs and assigns neutral preview swatches. All recovered originals are byte-preserved.
- Bounding boxes represent mesh extents. Get nominal engineering dimensions and tolerances from Fusion or measurements.
- The bundled PDF references are historical. Fusion and STEP files can contain normal model metadata or supplier attribution. Keep sources private until reviewed for redistribution.
- The physical LCD photo shows 00:01. The music loop and face sprites are software assets. Runtime sound effects are individual MP3s. The handoff omits logs, private prompts, environment files, private history and credentials.

## Live Fusion evidence

The November 8 document was opened through Fusion MCP. The tool read BRep geometry, visible/hidden flags, bounding boxes, appearance names and occurrence matrices. The CAD images use observed tessellation. Keep the separately printed posts in their own scene. No physical measurement of fit or colour was performed.
