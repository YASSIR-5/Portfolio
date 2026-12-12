# Portfolio asset audit

**Audit date:** 10 December 2026  
**Scope:** `C:\Users\aital\Documents\siteqom\Portfolio\assets`  
**Inventory:** 256 files in 34 subdirectories, 526,859,695 bytes (502.45 MiB). The complete filesystem tree is in §6.

| Project | Assets support now | Main limitation |
| --- | --- | --- |
| ENIAC | Reversible three-part enclosure explosion, a dated CAD electronics cutaway, and a face/state-machine demo | The installed electronics, finish and physical disassembly path still need verification |
| BLEU | Real UI capture gallery, recorded check-in replay, synthetic charts, and an interactive AI architecture diagram | Ten screenshot PNGs show loaders. Captures used the scripted fallback. No public live deployment was verified |
| Stage | Interactive five-VLAN Packet Tracer topology and a replay of documented tests | The final report is the only project file. The editable simulation and full configurations are missing |
| Personal | Short profile, CV and contact links, and a small source portrait | The current CV contains project claims that the primary materials do not support |

## 1. Scope and verification

I recursively inventoried the asset tree, read the 25 Markdown documents and parsed all 58 JSON files. I decoded all 97 raster images, parsed all 19 SVGs, read all six PDFs, checked manifest sizes and SHA-256 hashes, compared the ENIAC ZIP against its loose files, inspected the three GLB binaries and their pose data, and checked video containers and sampled frames. I checked BLEU against the pinned application source and ENIAC against the local v2.7 working tree referenced in the handoff. The final internship report controls the Stage findings. No source files were changed and no website was built. Verification covers the supplied evidence and sampled media. Native Fusion files were indexed and checked against the supplied exports and occurrence records. This audit did not reopen them in Fusion, rerun either application, call credentialed services, inspect the physical ENIAC unit or rerun the Packet Tracer lab.

| Subtree | Files | Bytes |
| --- | ---: | ---: |
| `02_BLEU` | 123 | 336,601,792 |
| `Personel` | 1 | 93,794 |
| `Stage` | 1 | 2,621,074 |
| `work` | 131 | 187,543,035 |

The BLEU manifest lists and matches all 122 files other than itself. The ENIAC manifest accounts for all 82 files in `01_ENIAC/`, with matching sizes and hashes for the 81 hashed entries. Its self-entry has no hash. The ZIP contains the same 82 files byte for byte and passed its CRC check. The audit found no zero-byte files. All duplicate files remain in the tree.

## 2. ENIAC desk robot

### Available assets

- **Native and manufacturing CAD.** `3D/Source/` contains the July linked Fusion archive `ENIAC_Project.f3z` with three embedded design packages, three standalone F3D designs, the November 8 registered and visible STEP exports, and the November 22 V3 visible-enclosure STEP. The three **Enclosure_V4** binary STLs are Main Body, Back Panel and Bottom Tray, in one print coordinate frame. The standalone component STEP references cover the Pi 3 Model A+, 2.8-inch ILI9341 display and mini speaker. The raw `fusion-export/` folder holds the original export records, mesh dumps and an additional all-body STEP. The adjacent Python, JavaScript and JSON files are handoff tooling, export requests and working data.
- **Web CAD and interaction data.** Three self-contained GLB files, the enclosure and November 8 pose specifications, two CAD assembly datasets with transforms/visibility/appearances, the component inventory, and a storyboard plus normalized scroll scenes.
- **Media.** Twelve render PNGs provide assembled, exploded, front, rear, right, transparent-background perspective, blueprint and electronics views. The sole physical photograph, `Bench_Display_Countdown.jpg` (1200 × 1600), shows the powered bench LCD reading `00:01`. It documents a bench test. The 12-second, 3840 × 2160 silent MP4 shows the software music-face loop. Three MP3s are standalone boot, sleep and soft cues. There are 15 main face PNGs and six timer/Pomodoro PNGs under `Legacy_Utility_Faces/`.
- **Technical documents.** Five software diagram SVG/JSON pairs cover voice, LLM, state machine, architecture and music. The hardware/software diagram is also a pair. The six-page `Encluser_Body.pdf` and nine-page engineering package document earlier enclosure designs. The top-level MSP2807 PDF and PNG document the manufacturer display outline. They support comparison with one V3 fit reference.

### Verified technical information

- The project is a personal, Pi-oriented Python desk assistant. The handoff identifies a Raspberry Pi 3 Model A+, 2.8-inch SPI ILI9341 TFT at native 240 × 320, a USB microphone and a 4 Ω / 3 W speaker reference. The source display driver uses a 320 × 240 landscape canvas and 90° rotation. The physical photo confirms a powered display. The installed LCD variant, microphone mount and audio output hardware remain unverified. [Source evidence](assets/work/portfolio-handoff/01_ENIAC/Documentation/SOURCE_EVIDENCE.md) · [Project notes](assets/work/portfolio-handoff/01_ENIAC/PROJECT_INFO.md)
- The referenced local v2.7 tree is based on `c714a1c` and contains changes beyond that commit. It uses OpenWakeWord ONNX, 48 kHz microphone capture, 16 kHz audio for Groq Whisper large v3, Groq GPT-OSS 20B/120B paths, edge-tts Ava Multilingual with `mpg123`, and Pillow with the ILI9341 driver. The source includes timer, Pomodoro, search, music queue/playback, SQLite-backed track history/cache, and generation guards for interrupted turns. Music uses `yt-dlp`, `mpv` and ALSA. The configured wake-model default is “Hey Jarvis,” and a “Hey ENIAC” model also exists. The running Pi configuration was unavailable. Wake detection and utility handling are local. Transcription, chat, speech generation and uncached track resolution use network services. The assets supply no timing, recognition, power or acoustic benchmarks. [Source evidence and working-tree paths](assets/work/portfolio-handoff/01_ENIAC/Documentation/SOURCE_EVIDENCE.md)
- The current local source corrects handoff wording about the timer. `commands/local.py` and `display/face_display.py` use a dedicated `TIMER` state with `Timer.png` and an `HH:MM:SS` value. `Time.png` is used for clock and the main Pomodoro display. The same renderer references timer-ring and Pomodoro filenames stored under the handoff's “Legacy” folder. Treat the current source as the authority for a state replay. The bench photograph represents the pictured build and moment. 
- Native November 22 V3 and the Mesh_File4 print folder use different artifact names. The three-part print-web mesh spans about 139.94 × 67.00 × 122.80 mm in width, height and depth when assembled. These are mesh extents. The historical engineering package gives 140 W × 90 D × 60 H mm, a different part breakdown and explicitly provisional component dimensions. Use it as iteration evidence. [Engineering package](assets/work/portfolio-handoff/01_ENIAC/Schematics/ENIAC_Enclosure_Engineering_Package.pdf) · [Component data](assets/work/portfolio-handoff/01_ENIAC/COMPONENTS.json)

### Animation readiness and technical limitations

| Model | Direct inspection | Practical use |
| --- | --- | --- |
| `ENIAC_Enclosure_Preview.glb` (1.97 MB) | Three named mesh nodes, three materials, 40,702 triangles. Exact node names are `main_body`, `rear_panel` and `bottom_tray`. The PBR swatches are neutral authored approximations. | Best starting point for the three-part scroll sequence. Source pose, offsets, camera views and hotspots already match the delivered model. |
| `ENIAC_Nov08_Registered_Assembly.glb` (1.08 MB) | 90 nodes, 52 meshes and 12 materials. Scene 0 has 28,260 triangles in seven independently moveable parent groups: rear panel, shell, tray, `Body3`, Pi, LCD and speaker. Scene 1 has eight loose screen posts, 128 triangles, in their print positions. | Date-labelled electronics cutaway with its own pose JSON. Pi, LCD and speaker had saved Fusion placements and were hidden in the saved design. The export makes them inspectable. `Body3` has a proposed movement and uncertain final attachment. |
| `ENIAC_V3_CAD_With_References.glb` (0.84 MB) | 97 nodes, 54 meshes and 12 materials. Scene 0 has the three visible enclosure parts and 8,106 triangles. Scene 1 has nine hidden fit-reference groups and 14,076 triangles, including Pi, legacy LCD, two LCD fit references including MSP2807, speaker, acrylic cap, camera fit and USB housing/plug envelopes. | Current exterior or a fit-study viewer. Select one LCD candidate at a time. Hidden reference models can overlap, and a fit envelope does not establish an installed part. |

- All three are glTF 2.0 binaries with position/normal geometry, PBR materials and named rigid transforms. They contain zero baked animation clips, textures, UV attributes, skins and cameras. Preset cameras live in JSON. The Fusion exports preserve appearance names such as Satin Steel and explicit RGB-derived swatches. Material settings are visual approximations. A screen face needs a positioned surface with UVs or a separately authored plane, oriented to the selected LCD. A 2D face viewer needs no 3D preparation.
- The print-preview pose file uses X right, Y up, Z forward and metres. For that GLB, use exact assembled transforms and interpolate the rear panel −71 mm on Z, shell +61 mm on Y, and tray −56 mm on Y. Apply the offsets in root space, keep hotspots node-local, and reverse to the exact start transforms. The three pose entries match the actual GLB node translations. The November 8 movable groups also match their supplied transforms. Its source rotations are baked into the meshes and the original Fusion matrices are retained. The historical CAD origin is `[6.9, −0.7, 4.5]` cm. V3 uses `[6.9, −0.7, 3.0]` cm, matching the print-preview origin after conversion. Show revisions in distinct views. When swapping in the V3 mesh, use its own starting transforms and verify its hotspot placements. [Print pose data](assets/work/portfolio-handoff/01_ENIAC/EXPLODED_VIEW.json) · [November 8 pose data](assets/work/portfolio-handoff/01_ENIAC/3D/Web/ENIAC_Nov08_Exploded_View.json) · [V3 fit references](assets/work/portfolio-handoff/01_ENIAC/Documentation/V3_FIT_REFERENCES.md)
- Both pose specs mark clearances unvalidated. The geometry supports an accurate **CAD-derived assembled pose** and an editorial explosion. A mechanically accurate disassembly needs checked extraction directions, fastener order, cable slack, connector access and intermediate clearances. The print-preview electronics entries have null transforms. The November 8 and V3 records cannot fill those gaps for the as-built unit without a revision check. The dated export's reported bound-centre agreement is within 0.8 mm, with differences up to 4.1 mm at rounded edges due to native bound calculation. The native F3D archives need Fusion for full review.

### Missing, duplicated or unsuitable assets

- Needed for the final as-built sequence are a confirmed version and matching assembly, a verified LCD and bracket, installed Pi/speaker/mic and amplifier or audio-output board, wiring, fasteners, power lead and removable mounts. Confirm finish/colour, material, screen position and UVs, actual pinout/audio chain, and fitting/clearance. The hardware interface diagram is suitable for a system overview. The complete wiring schematic is missing.
- Needed for physical documentation are clear exterior and internal photos plus footage of startup, wake through spoken response, timer/Pomodoro, music controls and assembly. The current bench photograph and software loop cover only those individual pieces of evidence.
- The ENIAC archive duplicates the whole 82-file handoff. Four source CAD files have exact twins in `fusion-export/`: November 8 F3D, November 8 registered STEP, November 8 visible STEP (named `ENIAC_Nov08_Assembly.step` there), and V3 STEP. The Front Panel, V3 and November 8 Fusion-preview PNGs are byte-identical across their three filenames. The two raw November 8 assembly/all-body metadata JSON files are also identical. Keep one public copy of each chosen derivative. The three distinct `Nov08_CAD_*.png` renders are better evidence for the historical revision than the repeated Fusion preview. Confirm redistribution scope for source CAD and UI sounds.

### Recommended interactions

1. **Enclosure scroll sequence.** Reveal assembled, orbit, separate the three named parts, pause for keyboard/click/touch inspection, then reassemble. Use front, rear and exploded stills plus a part list for reduced motion or unavailable 3D.
2. **November 8 cutaway.** Let visitors select Pi, LCD or speaker and inspect the dated CAD grouping. Keep the eight loose posts optional in their own manufacturing scene. An optional V3 fit-study mode can switch among individual reference candidates.
3. **Face and signal replay.** Use the actual sprites and graph data to step through wake, listening, thinking, speaking, idle and the music branch. Use captions for local/remote transitions and the bench photograph to show the physical LCD. Label the existing loop as screen animation. A source-correct timer preview can render digits over its supplied sprite.

## 3. BLEU / Team Pulsar

### Available assets

- **Application evidence.** Twenty-five app screenshot PNGs, two hero WebPs, a contact sheet, three capture indexes, two local video recordings and a scripted check-in JSON. Desktop core captures are 2880 × 1620 and the audited keyboard mobile capture is 780 × 1688. The local walkthroughs are 35.00 seconds and 19.44 seconds, 1920 × 1080 and silent. In sampled frames, the 35-second clip still opens on sign-in and spends most of its sampled time on the dashboard. The shorter clip shows the export dialog, keyboard check-in, completion, and reports via an intermediate loader. Trim or chapter the existing demos accordingly. The mobile screenshots are emulated viewports.
- **Architecture and data.** Current inference, proposed local path, and alert/report logic each have PNG and SVG diagrams. The AI graph supplies node IDs, edges and implementation status. The handoff includes synthetic Lin telemetry, seeded crew-life data, illustrative 1–5 wellbeing ratings, demo alert rules, three chart SVGs, a hackathon timeline, technical/evidence ledgers, a storyboard and scene JSON.
- **Identity and photography.** Six mascot states in SVG/PNG pairs, an expression sheet, six original texture WebPs, the repository favicon and a palette with Inter/Manrope. There are five 240 × 240 portraits from the labelled final slide. Research supplies NASA Earthrise and Blue Marble originals and web copies with image metadata and credit records. These are editorial material for the project context.
- **Original presentation.** Six PDF pages, six slide PNGs, a contact sheet, a cue-timed voiceover script, and two 30-second source videos. The 4K commercial is 298.6 MB and the 1080p submission is 8.78 MB. Both have audio tracks. The sampled submission includes captions and a closing AI-use/narration disclosure. Three silent 1080p fast-start promotional extracts run 6, 8 and 5 seconds, respectively. Two repository VP9 WebMs supply the login/logout motion. The poster JPG accompanies the promotional footage. [Original presentation](assets/02_BLEU/Presentation/PULSAR-original.pdf) · [Media index](assets/02_BLEU/Videos/MEDIA_INDEX.json)

### Verified technical information

- Five people are credited in the original deck: Elian Marzari, Irmak Avci, Victor Delannoy, Adam Khalloufi and Yassir Ait Ali. The user reports leading LLM integration and contributing to software and UI/UX. Attribution is collaborative. The event is described as a 48-hour NASA Space Apps hackathon. The timeline logs 37 commits over about 27 hours and 20 minutes, the visible code window. The final slides document the check-in and dashboard pitch and identify wearable feeds, habitat integration and health forecasting as future vision. [Original presentation](assets/02_BLEU/Presentation/PULSAR-original.pdf) · [Evidence ledger](assets/02_BLEU/Documentation/EVIDENCE_LEDGER.json) · [Timeline](assets/02_BLEU/HACKATHON_TIMELINE.json)
- The pinned repository uses Next.js, React, TypeScript, Tailwind and Recharts with Python FastAPI and disk-backed seed data. Prototype features include astronaut and flight-surgeon views, dashboard charts, role-based visibility, an assistant overlay, reports, and crew-life features. The rotatable body is a projected SVG illustration. Chat sessions, reports and changed crew state are in memory. The handoff records 57 backend tests passing and a successful TypeScript check. Its successful UI reproduction used Next webpack after a Turbopack Google-font resolution failure. These were the handoff's checks. [Pinned app source](https://github.com/kha-adam/nasa-health/tree/fefcfdaa8fea41bdb1a41cca6447428302643e5f) · [Verification record](assets/02_BLEU/Documentation/VERIFICATION.md)
- The active chat source calls remote Groq `openai/gpt-oss-20b` at temperature 0.5, maximum 600 completion tokens, low reasoning effort and hidden reasoning. The handoff records an approximately five-second deadline. Prompt context includes current readings, selected events, profile/mission context and up to 12 recent turns with content capped at 1,500 characters per turn. The final reply is also capped at 1,500 characters. The application has a deterministic fallback. Optional speech uses Groq `whisper-large-v3-turbo`, Fish `s2.1-pro-free` and browser-dependent features. Captured conversations used the fallback without cloud keys. Reports are rule-based and generated on explicit finish. The Earth reply is simulated. The source and handoff support contextual prompting and demo rules. They supply no evidence of model training, fine-tuning, retrieval-augmented generation, or an end-to-end offline product. [Groq runtime source](https://github.com/kha-adam/nasa-health/blob/fefcfdaa8fea41bdb1a41cca6447428302643e5f/backend/core/groq_chat.py) · [Session API](https://github.com/kha-adam/nasa-health/blob/fefcfdaa8fea41bdb1a41cca6447428302643e5f/backend/main.py) · [AI architecture](assets/02_BLEU/AI_ARCHITECTURE.json)
- The separate reported Ollama experiment uses `qwen3.5:9b-q8_0` and about 16 GB RAM. This is a user report. The integration, peak memory, context length, hardware and decoding setup lack runtime evidence. Keep the local diagram labelled as proposed. The richer legacy Fish context has a different scope from the active Groq prompt. [Architecture notes](assets/02_BLEU/Architecture/ARCHITECTURE_NOTES.md) · [Legacy context source](https://github.com/kha-adam/nasa-health/blob/fefcfdaa8fea41bdb1a41cca6447428302643e5f/backend/core/blue_context.py)
- The three portable series are heart rate (BPM), radiation dose rate (µSv/h), and sleep duration (hours), each with raw, hourly and daily forms. Raw data is sampled every 15 minutes. Display a daily sleep duration once per day. Use the actual units and preserve the distinction between dose rate and accumulated dose. The values come from fictional mission data. NASA sources contribute aggregate context and metadata. The 1–5 wellbeing ratings are portfolio illustrations. Status bands are fixed demo rules. The recorded check-in documents a streak change from 0 to 1. There is no evidence for real wearable ingestion, clinical outcomes, spaceflight use or actual Earth uplink. [Data dictionary](assets/02_BLEU/Datasets/DATA_DICTIONARY.md) · [Original metric rules](https://github.com/kha-adam/nasa-health/blob/fefcfdaa8fea41bdb1a41cca6447428302643e5f/backend/core/metrics.py) · [Scripted check-in](assets/02_BLEU/Datasets/SCRIPTED_CHECK_IN_EXAMPLE.json)

### Missing, duplicated or unsuitable assets

| Finding | Impact |
| --- | --- |
| `03` through `07` desktop and mobile all show loaders | Recapture fully settled metric, crew-life and initial-report pages. The supplied contact sheet reproduces the bad captures. |
| Four exact desktop duplicates (`03`, `04`, `05`, `06`) and four exact mobile duplicates (`03`, `04`, `05`, `07`) | Filenames and index entries do not establish feature coverage. Desktop `07` and mobile `06` are distinct loader images. Fifteen screenshot PNGs show actual UI states. |
| `mascot-idle.png` and `mascot-listening.png` are byte-identical | Use the SVGs or intentional motion cues if those states need to read differently. |
| No verified public deployment | Link to the repo and show a recorded demo. The listed ports 3010/8010 are localhost development services. The audit confirmed access to the pinned source. |
| No editable slide deck, approved B/heartbeat master, high-resolution headshots, group or event photography | Use PDF/slide derivatives, repository identity and small team credits where permitted. Team portraits lack confirmed standalone reuse permission. |
| No cloud-voice validation, local-Qwen reproducibility artifacts, 3D/body mesh, avatar rig or layer-separated animation source | Use the actual SVG, sprites, data, diagrams and recorded replay. A live or offline full-stack demo would need additional verified work. |

The large 4K file is best kept as archival source. The supplied silent derivatives avoid the soundtrack issue, and original footage and team/NASA imagery retain their separate credits and usage considerations. The promotional footage shows an earlier styled UI and uses pitch language such as “real-time.” The fresh captures and current source govern implementation claims. [Rights record](assets/02_BLEU/Research/RIGHTS.md) · [Demo links](assets/02_BLEU/Documentation/DEMO_LINKS.json)

### Animation readiness and recommended interactions

1. **App and check-in replay.** Use the clean dashboard and mental-health desktop/mobile pairs and the assistant, keyboard input, response, completion, reports and surgeon captures. The shorter recording provides real app motion. Label it “recorded scripted fallback.” Review the sign-in lead-in before using the longer recording. Use the export screenshot for the export-dialog state.
2. **Telemetry explorer.** Provide metric and aggregation switches, tooltips on real sample coordinates, labelled synthetic data and units, and a static/table alternative. Use these charts to cover metric detail until settled screenshots are captured.
3. **Architecture explorer.** Use the graph to trace browser input, context assembly, Groq or fallback, reply and rule-based report. Offer a separate labelled view for the proposed local path. Trigger mascot state changes with client-side SVG/PNG swaps or existing motion clips. The project supplies no scene rig.
4. **Pitch and team.** Use the six original slide images in a manual carousel or the PDF as the archive. Use the deck's credit slide or the small recoverable portrait crops when approved. A dated development timeline can use the repository commits and identify the broader event as team-reported.

## 4. Stage — Akram Info

### Available assets and verified technical information

`Rapport de Stage (1).pdf` is the final 27-page report. It documents the six-week internship at Akram Info in Marrakech from 25 May to 4 July 2026. The completed technical work was to analyse needs, design a segmented network, configure a Cisco Packet Tracer lab, document it and test selected flows. Page 24 describes real implementation as a possible next step. The initial proposal is absent from the audited tree and does not determine the findings. [Final internship report](<assets/Stage/Rapport de Stage (1).pdf>)

The report records a Cisco 2911 `R1-Gateway`, a Cisco 2960 `SW1-Core`, five simulated client PCs and one server. The 802.1Q trunk uses `Gi0/1` and carries the five project VLANs. The router uses five router-on-a-stick subinterfaces at `.1`. Page 15's switch output shows VLAN 1 and default legacy entries as well as the five project VLANs. The design counts only the five project zones.

| VLAN | Zone | Subnet and gateway | Switch access port |
| --- | --- | --- | --- |
| 10 | ADMIN | `10.0.10.0/24`, `10.0.10.1` | `Fa0/1` |
| 20 | MANAGEMENT | `10.0.20.0/24`, `10.0.20.1` | `Fa0/2–3` |
| 30 | CCTV | `10.0.30.0/24`, `10.0.30.1` | `Fa0/4` |
| 40 | ACCUEIL | `10.0.40.0/24`, `10.0.40.1` | `Fa0/5` |
| 50 | SERVER | `10.0.50.0/24`, `10.0.50.1` | `Fa0/6` |

The server `10.0.50.10` provides DHCP and DNS and stands in for the NVR. `intranet.akraminfo.local` resolves to the server in the simulation. The report describes inbound ACLs on the Admin, CCTV and Accueil subinterfaces, server access for Admin and Accueil, narrow CCTV access to its gateway and the lab server, and broader Management access for supervision. Page 18 lists nine passing checks, including Admin DHCP, permitted server paths, blocked paths, Management reachability and DNS. Pages 19–21 show direct examples. Admin reaches the server by IP and by DNS name. CCTV reaches the server and is blocked to the Admin host. Accueil reaches the server and is blocked to that Admin host. The page 18 summary lists a separate CCTV-to-Management refusal. Keep the summary and the screenshot evidence precise. [Final internship report, pp. 10–22](<assets/Stage/Rapport de Stage (1).pdf#page=10>)

### Media, limitations and animation readiness

- The report embeds company/school logos, a location map, a storefront image and workplace imagery on pages 1 and 5–7. Page 13 has the original lab topology (1009 × 702). Pages 15–16 show switch/trunk and router subinterface outputs. Pages 19–21 have readable Packet Tracer CLI screenshots. Page 27 contains only the footer. The PDF supplies the only copies in the asset tree.
- The `.pkt` project, router/switch configs, complete ACL text, packet captures, separate photos and video are absent. The available record supports the simulation results. It supplies no production deployment evidence or independent validation of a full policy matrix. The CV's seven VLANs, 15 users and pfSense/Docker/VirtualBox statement are unsupported by the final report.
- **Recommended interaction:** redraw page 13 as a labelled 2D topology with focusable VLANs and replay specific proven cases from pages 18–21. Light the outbound path and mark the router policy decision or server response. Offer the original screenshot beside each available case. Label the interaction as a replay of the Packet Tracer lab. A live Packet Tracer demonstration requires the source lab file.

## 5. Personal

- The only file under the actual folder name `Personel/` is `AlternanceCV-00.pdf`, a one-page French CV. It includes a real embedded 252 × 378 portrait JPEG, education, skills, projects and a September 2027 alternance target in embedded systems and industrial automation. The small portrait is usable at profile-card size. A separately labelled Yassir portrait is also visible on the final BLEU slide at small size. No standalone high-resolution personal portrait, alternate CV, editable CV or separate contact sheet is supplied.
- Contact fields present in the CV are email, telephone, GitHub and LinkedIn. The two profile URLs appear as printed text. The CV has no clickable link annotations. The private handoff can refer to the CV for the exact email and phone values. Public placement can start with the profile links. [CV](assets/Personel/AlternanceCV-00.pdf) · [GitHub](https://github.com/YASSIR-5) · [LinkedIn](https://www.linkedin.com/in/yassir-aitali/)
- **Editorial issue and interaction readiness.** The current CV describes a completed local/offline BLEU integration, local ENIAC LLMs, and the broader Stage stack noted above. The primary evidence supports remote BLEU inference plus a separate reported local experiment, remote ENIAC LLM paths, and the five-VLAN Packet Tracer lab. Use the primary-record wording on the portfolio and revise these CV lines before a public CV download. A profile card, contact links, and a photo/CV preview can use the assets here. No personal animation source is supplied.

## 6. Complete directory structure

The tree lists every loose file and directory. `01_ENIAC.zip` contains an exact archival copy of the `01_ENIAC/` subtree shown below.

```text
assets/
├── 02_BLEU/
│   ├── Animation/
│   │   └── SCENES.json
│   ├── Architecture/
│   │   ├── 01-current-inference-pipeline.png
│   │   ├── 01-current-inference-pipeline.svg
│   │   ├── 02-proposed-local-architecture.png
│   │   ├── 02-proposed-local-architecture.svg
│   │   ├── 03-health-alert-report-logic.png
│   │   ├── 03-health-alert-report-logic.svg
│   │   └── ARCHITECTURE_NOTES.md
│   ├── Branding/
│   │   ├── bleu-expressions.png
│   │   ├── blue-matter.webp
│   │   ├── chrome-sphere.webp
│   │   ├── fluid-wave-glass-clear.webp
│   │   ├── fluid-wave-glass.webp
│   │   ├── fluid-wave.webp
│   │   ├── glacier-texture.webp
│   │   ├── mascot-happy.png
│   │   ├── mascot-happy.svg
│   │   ├── mascot-idle.png
│   │   ├── mascot-idle.svg
│   │   ├── mascot-laughing.png
│   │   ├── mascot-laughing.svg
│   │   ├── mascot-listening.png
│   │   ├── mascot-listening.svg
│   │   ├── mascot-speaking.png
│   │   ├── mascot-speaking.svg
│   │   ├── mascot-thinking.png
│   │   ├── mascot-thinking.svg
│   │   ├── PALETTE.json
│   │   ├── README.md
│   │   └── repository-icon.svg
│   ├── Datasets/
│   │   ├── ALERT_RULES.json
│   │   ├── DATA_DICTIONARY.md
│   │   ├── heart_rate_bpm-preview.svg
│   │   ├── radiation_rate_usv_h-preview.svg
│   │   ├── SCRIPTED_CHECK_IN_EXAMPLE.json
│   │   └── sleep_hours-preview.svg
│   ├── Documentation/
│   │   ├── DEMO_LINKS.json
│   │   ├── EVIDENCE_LEDGER.json
│   │   ├── FEATURE_MATRIX.json
│   │   ├── HACKATHON_STORY.md
│   │   ├── PORTFOLIO_COPY.md
│   │   ├── PROVENANCE.md
│   │   ├── RUN_LOCALLY.md
│   │   ├── TECH_STACK.json
│   │   └── VERIFICATION.md
│   ├── Photography/
│   │   ├── PORTRAIT_INDEX.json
│   │   ├── README.md
│   │   ├── team-portrait-X30.png
│   │   ├── team-portrait-X37.png
│   │   ├── team-portrait-X42.png
│   │   ├── team-portrait-X47.png
│   │   └── team-portrait-X52.png
│   ├── Presentation/
│   │   ├── original-commercial-30s-4k.mp4
│   │   ├── original-submission-1080p.mp4
│   │   ├── PULSAR-original.pdf
│   │   ├── README.md
│   │   ├── slide-01.png
│   │   ├── slide-02.png
│   │   ├── slide-03.png
│   │   ├── slide-04.png
│   │   ├── slide-05.png
│   │   ├── slide-06.png
│   │   ├── slides-contact-sheet.jpg
│   │   └── VOICEOVER-original.md
│   ├── Research/
│   │   ├── NASA/
│   │   │   ├── as08-14-2383-metadata.json
│   │   │   ├── as08-14-2383-original.jpg
│   │   │   ├── as08-14-2383-web.jpg
│   │   │   ├── as17-148-22727-metadata.json
│   │   │   ├── as17-148-22727-original.jpg
│   │   │   ├── as17-148-22727-web.jpg
│   │   │   └── RIGHTS_AND_CREDITS.json
│   │   ├── REPOSITORY_NASA_SOURCES.md
│   │   ├── RIGHTS.md
│   │   └── SOURCES.json
│   ├── Screenshots/
│   │   ├── 01-dashboard-desktop.png
│   │   ├── 01-dashboard-mobile.png
│   │   ├── 02-mental-health-desktop.png
│   │   ├── 02-mental-health-mobile.png
│   │   ├── 03-heart-rate-desktop.png
│   │   ├── 03-heart-rate-mobile.png
│   │   ├── 04-radiation-desktop.png
│   │   ├── 04-radiation-mobile.png
│   │   ├── 05-sleep-desktop.png
│   │   ├── 05-sleep-mobile.png
│   │   ├── 06-crew-life-desktop.png
│   │   ├── 06-crew-life-mobile.png
│   │   ├── 07-reports-desktop.png
│   │   ├── 07-reports-mobile.png
│   │   ├── 08-assistant-desktop.png
│   │   ├── 08-assistant-mobile.png
│   │   ├── 09-reminders-desktop.png
│   │   ├── 10-export-desktop.png
│   │   ├── 11-check-in-keyboard-desktop.png
│   │   ├── 11-check-in-keyboard-mobile.png
│   │   ├── 12-check-in-response-desktop.png
│   │   ├── 13-check-in-completed-desktop.png
│   │   ├── 14-reports-after-check-in-desktop.png
│   │   ├── 15-report-detail-desktop.png
│   │   ├── 16-surgeon-crew-overview-desktop.png
│   │   ├── CAPTURE_INDEX.json
│   │   ├── CONTACT_SHEET.jpg
│   │   ├── EXTRA_CAPTURE_INDEX.json
│   │   ├── hero-assistant.webp
│   │   ├── hero-dashboard.webp
│   │   └── SUPPLEMENTAL_CAPTURES.json
│   ├── Videos/
│   │   ├── application-walkthrough.mp4
│   │   ├── assistant-extract-silent.mp4
│   │   ├── blue-login-transition.webm
│   │   ├── blue-logout-transition.webm
│   │   ├── check-in-walkthrough.mp4
│   │   ├── feature-extract-silent.mp4
│   │   ├── hero-loop-silent.mp4
│   │   ├── hero-poster.jpg
│   │   ├── MEDIA_INDEX.json
│   │   └── README.md
│   ├── AI_ARCHITECTURE.json
│   ├── ANIMATION_STORYBOARD.md
│   ├── ASSET_MANIFEST.json
│   ├── DEMO_DATA.json
│   ├── HACKATHON_TIMELINE.json
│   ├── MISSING_ASSETS.md
│   ├── PROJECT_INFO.md
│   └── README.md
├── Personel/
│   └── AlternanceCV-00.pdf
├── Stage/
│   └── Rapport de Stage (1).pdf
└── work/
    ├── portfolio-handoff/
    │   ├── 01_ENIAC/
    │   │   ├── 3D/
    │   │   │   ├── Source/
    │   │   │   │   ├── Enclosure_V4/
    │   │   │   │   │   ├── Back_Panel.stl
    │   │   │   │   │   ├── Bottom_Tray.stl
    │   │   │   │   │   └── Main_Body.stl
    │   │   │   │   ├── Reference_Parts/
    │   │   │   │   │   ├── ILI9341_2_8in.step
    │   │   │   │   │   ├── Mini_Speaker_4ohm_3W.step
    │   │   │   │   │   └── Raspberry_Pi_3_A_Plus.step
    │   │   │   │   ├── ENIAC_Front_Panel.f3d
    │   │   │   │   ├── ENIAC_Nov08_Assembly.f3d
    │   │   │   │   ├── ENIAC_Nov08_Registered_Assembly.step
    │   │   │   │   ├── ENIAC_Nov08_Visible_Enclosure.step
    │   │   │   │   ├── ENIAC_Project.f3z
    │   │   │   │   ├── ENIAC_V3.f3d
    │   │   │   │   └── ENIAC_V3_Enclosure.step
    │   │   │   ├── Textures/
    │   │   │   │   ├── Faces/
    │   │   │   │   │   ├── Blink.png
    │   │   │   │   │   ├── Error.png
    │   │   │   │   │   ├── Idle.png
    │   │   │   │   │   ├── Judge.png
    │   │   │   │   │   ├── Listening.png
    │   │   │   │   │   ├── Music.png
    │   │   │   │   │   ├── ok-wink.png
    │   │   │   │   │   ├── Searching.png
    │   │   │   │   │   ├── Sleeping.png
    │   │   │   │   │   ├── SpeakingA.png
    │   │   │   │   │   ├── SpeakingB.png
    │   │   │   │   │   ├── thinkingA.png
    │   │   │   │   │   ├── thinkingB.png
    │   │   │   │   │   ├── Time.png
    │   │   │   │   │   └── Turn_Off.png
    │   │   │   │   └── Legacy_Utility_Faces/
    │   │   │   │       ├── Pomo_Break.png
    │   │   │   │       ├── Pomo_Focus.png
    │   │   │   │       ├── Pomo_Wink.png
    │   │   │   │       ├── Timer.png
    │   │   │   │       ├── Timer_RingA.png
    │   │   │   │       └── Timer_RingB.png
    │   │   │   └── Web/
    │   │   │       ├── ENIAC_Enclosure_Preview.glb
    │   │   │       ├── ENIAC_Nov08_Assembly_Data.json
    │   │   │       ├── ENIAC_Nov08_Exploded_View.json
    │   │   │       ├── ENIAC_Nov08_Registered_Assembly.glb
    │   │   │       ├── ENIAC_V3_Assembly_Data.json
    │   │   │       ├── ENIAC_V3_CAD_With_References.glb
    │   │   │       └── README.md
    │   │   ├── Animation/
    │   │   │   └── SCENES.json
    │   │   ├── Architecture/
    │   │   │   ├── LLM_Integration.json
    │   │   │   ├── LLM_Integration.svg
    │   │   │   ├── Music_Playback.json
    │   │   │   ├── Music_Playback.svg
    │   │   │   ├── Software_Architecture.json
    │   │   │   ├── Software_Architecture.svg
    │   │   │   ├── State_Machine.json
    │   │   │   ├── State_Machine.svg
    │   │   │   ├── Voice_Pipeline.json
    │   │   │   └── Voice_Pipeline.svg
    │   │   ├── Documentation/
    │   │   │   ├── SOURCE_EVIDENCE.md
    │   │   │   └── V3_FIT_REFERENCES.md
    │   │   ├── Photos/
    │   │   │   └── Bench_Display_Countdown.jpg
    │   │   ├── Renders/
    │   │   │   ├── Enclosure_Crease_Blueprint.png
    │   │   │   ├── Enclosure_Exploded.png
    │   │   │   ├── Enclosure_Front.png
    │   │   │   ├── Enclosure_Hero.png
    │   │   │   ├── Enclosure_Perspective_Transparent.png
    │   │   │   ├── Enclosure_Rear.png
    │   │   │   ├── Enclosure_Right.png
    │   │   │   ├── ENIAC_Front_Panel_fusion_preview.png
    │   │   │   ├── ENIAC_V3_fusion_preview.png
    │   │   │   ├── Nov08_CAD_Assembled.png
    │   │   │   ├── Nov08_CAD_Electronics_Closeup.png
    │   │   │   └── Nov08_CAD_Exploded.png
    │   │   ├── Schematics/
    │   │   │   ├── Encluser_Body.pdf
    │   │   │   ├── ENIAC_Enclosure_Engineering_Package.pdf
    │   │   │   ├── Hardware_Software.json
    │   │   │   └── Hardware_Software.svg
    │   │   ├── Videos/
    │   │   │   ├── UI_Audio/
    │   │   │   │   ├── Bootup.mp3
    │   │   │   │   ├── Sleep.mp3
    │   │   │   │   └── Soft.mp3
    │   │   │   └── Music_Face_Loop.mp4
    │   │   ├── ANIMATION_STORYBOARD.md
    │   │   ├── ASSET_MANIFEST.json
    │   │   ├── COMPONENTS.json
    │   │   ├── EXPLODED_VIEW.json
    │   │   ├── MISSING_ASSETS.md
    │   │   ├── PROJECT_INFO.md
    │   │   └── README.md
    │   ├── fusion-export/
    │   │   ├── ENIAC_Nov08_AllBodies.json
    │   │   ├── ENIAC_Nov08_AllBodies.step
    │   │   ├── ENIAC_Nov08_AllBodies_meshes.json
    │   │   ├── ENIAC_Nov08_Assembly.f3d
    │   │   ├── ENIAC_Nov08_Assembly.json
    │   │   ├── ENIAC_Nov08_Assembly.step
    │   │   ├── ENIAC_Nov08_Assembly_meshes.json
    │   │   ├── ENIAC_Nov08_Fusion_Preview.png
    │   │   ├── ENIAC_Nov08_Registered_Assembly.step
    │   │   ├── ENIAC_V3_Enclosure.step
    │   │   ├── ENIAC_V3_Occurrences.json
    │   │   └── ENIAC_V3_Selected_meshes.json
    │   ├── 01_ENIAC.zip
    │   ├── architecture.py
    │   ├── cache_read.py
    │   ├── documents.cjs
    │   ├── finish.py
    │   ├── fusion-export-all.json
    │   ├── fusion-export-project.json
    │   ├── fusion-export-template.py
    │   ├── fusion-inventory-project.json
    │   ├── fusion-mcp.cjs
    │   ├── fusion-open-project.json
    │   ├── fusion-open-v3.json
    │   ├── fusion-open.json
    │   ├── fusion-result.json
    │   ├── fusion-search.json
    │   ├── fusion-step-complete-final.json
    │   ├── fusion-step-complete-ready.json
    │   ├── fusion-step-complete-retry.json
    │   ├── fusion-step-complete.json
    │   ├── fusion-v3-export.json
    │   ├── fusion-v3-meshes.json
    │   ├── fusion-v3-occurrences.json
    │   ├── geometry.cjs
    │   ├── historical-render-data.json
    │   ├── historical-renders.cjs
    │   ├── historical.py
    │   ├── integrate.py
    │   ├── inventory.json
    │   ├── link-history.py
    │   ├── measure.py
    │   ├── stage.py
    │   ├── v3-render-data.json
    │   ├── v3_integrate.py
    │   ├── v3_model.py
    │   └── v3_step.py
    ├── MSP2807_Size.pdf
    └── MSP2807_Size.png
```
