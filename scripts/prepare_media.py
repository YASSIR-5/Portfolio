"""Build the portfolio's allowlisted derivatives without touching source assets."""
from pathlib import Path
import argparse
import json
import re
import shutil

from PIL import Image, ImageOps
from pypdf import PdfReader, PdfWriter

parser = argparse.ArgumentParser()
parser.add_argument("--erasmus-sheet", type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
src = root / "assets"
eniac = src / "work/portfolio-handoff/01_ENIAC"
bleu = src / "02_BLEU"
output = root / "public/media"
content = root / "src/content"
content.mkdir(parents=True, exist_ok=True)

def read_json(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))

def evidence(name, data):
    path = content / "evidence" / (name + ".json")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")

pose = read_json(eniac / "EXPLODED_VIEW.json")
evidence("eniac-print-pose", {key: pose[key] for key in ("camera", "components")})
pose = read_json(eniac / "3D/Web/ENIAC_Nov08_Exploded_View.json")
evidence("eniac-history-pose", {key: pose[key] for key in ("camera", "parts", "rootBodies")})
state = read_json(eniac / "Architecture/State_Machine.json")
evidence("eniac-states", {key: state[key] for key in ("nodes", "edges")})
evidence("eniac-voice", {"edges": read_json(eniac / "Architecture/Voice_Pipeline.json")["edges"]})
ai = read_json(bleu / "AI_ARCHITECTURE.json")
evidence("bleu-architecture", {"nodes": [{"id": node["id"]} for node in ai["nodes"]], "edges": ai["edges"]})
demo = read_json(bleu / "DEMO_DATA.json")
evidence("bleu-telemetry", {key: demo[key] for key in ("telemetry", "daily_checkins")})
evidence("bleu-replay", read_json(bleu / "Datasets/SCRIPTED_CHECK_IN_EXAMPLE.json"))
timeline = read_json(bleu / "HACKATHON_TIMELINE.json")
evidence("bleu-timeline", {"commits": timeline["commits"]})

def target(name):
    file = output / name
    file.parent.mkdir(parents=True, exist_ok=True)
    return file

def webp(image, name, width, quality=82):
    if isinstance(image, Path):
        with Image.open(image) as source:
            image = ImageOps.exif_transpose(source)
    image = image.copy()
    if image.width > width:
        image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS).save(
            target(name), "WEBP", quality=quality, method=6
        )
    else:
        image.save(target(name), "WEBP", quality=quality, method=6)

def copy(source, name):
    shutil.copyfile(source, target(name))

for relative, name, width in (
    ("Renders/Enclosure_Hero.png", "eniac/hero.webp", 1540),
    ("Renders/Enclosure_Exploded.png", "eniac/exploded.webp", 1320),
    ("Renders/Nov08_CAD_Exploded.png", "eniac/cutaway.webp", 1320),
    ("Renders/Enclosure_Perspective_Transparent.png", "eniac/product.webp", 1120),
    ("Renders/Enclosure_Front.png", "eniac/front.webp", 1080),
    ("Renders/Enclosure_Rear.png", "eniac/rear.webp", 1080),
    ("Photos/Bench_Display_Countdown.jpg", "eniac/bench.webp", 960),
):
    webp(eniac / relative, name, width)

for name in ("ENIAC_Enclosure_Preview", "ENIAC_Nov08_Registered_Assembly"):
    copy(eniac / "3D/Web" / (name + ".glb"), "eniac/" + name + ".glb")

for name in ("Voice_Pipeline", "LLM_Integration", "Music_Playback"):
    copy(eniac / "Architecture" / (name + ".svg"), "eniac/" + name + ".svg")

for name in ("Idle", "Listening", "thinkingA", "thinkingB", "SpeakingA", "SpeakingB",
             "Blink", "Searching", "Sleeping", "Judge", "Music", "Time"):
    copy(eniac / "3D/Textures/Faces" / (name + ".png"), "eniac/faces/" + name + ".png")
for name in ("Timer", "Timer_RingA", "Timer_RingB", "Pomo_Focus", "Pomo_Break"):
    copy(eniac / "3D/Textures/Legacy_Utility_Faces" / (name + ".png"),
         "eniac/faces/" + name + ".png")

for suffix, name in (
    ("01-dashboard-desktop", "dashboard"), ("01-dashboard-mobile", "dashboard-mobile"),
    ("02-mental-health-desktop", "mental"), ("02-mental-health-mobile", "mental-mobile"),
    ("08-assistant-desktop", "assistant"), ("11-check-in-keyboard-desktop", "keyboard"),
    ("12-check-in-response-desktop", "reply"), ("13-check-in-completed-desktop", "complete"),
    ("14-reports-after-check-in-desktop", "reports"), ("16-surgeon-crew-overview-desktop", "crew"),
):
    mobile = name.endswith("-mobile")
    webp(bleu / "Screenshots" / (suffix + ".png"), "bleu/" + name + ".webp", 650 if mobile else 1440)
    if name in ("dashboard", "mental"):
        webp(bleu / "Screenshots" / (suffix + ".png"), "bleu/" + name + "-small.webp", 740)

for stem, name in (("as08-14-2383", "earthrise"), ("as17-148-22727", "blue-marble")):
    webp(bleu / "Research/NASA" / (stem + "-web.jpg"), "bleu/" + name + ".webp", 1440)

for suffix in ("idle", "thinking", "speaking", "happy"):
    copy(bleu / "Branding" / ("mascot-" + suffix + ".svg"), "bleu/mascot-" + suffix + ".svg")
for name in ("01-current-inference-pipeline", "02-proposed-local-architecture", "03-health-alert-report-logic"):
    copy(bleu / "Architecture" / (name + ".svg"), "bleu/" + name + ".svg")
for suffix in ("hero-loop-silent", "application-walkthrough", "check-in-walkthrough"):
    copy(bleu / "Videos" / (suffix + ".mp4"), "bleu/" + suffix + ".mp4")
copy(bleu / "Presentation/PULSAR-original.pdf", "bleu/pulsar.pdf")
for i in range(1, 7):
    file = f"slide-{i:02}"
    webp(bleu / "Presentation" / (file + ".png"), "bleu/" + file + ".webp", 1440)

report = PdfReader(src / "Stage/Rapport de Stage (1).pdf")
for page, name in ((13, "topology"), (15, "switch"), (16, "router"),
                   (19, "admin"), (20, "cctv"), (21, "reception")):
    figure = report.pages[page - 1].images[0].image
    webp(figure, "internship/" + name + ".webp", 1180, 90)

excerpt = PdfWriter()
for page in (13, 15, 16):
    excerpt.add_page(report.pages[page - 1])
excerpt.add_metadata({"/Title": "Akram Info — Packet Tracer technical excerpt"})
excerpt.write(target("internship/packet-tracer-excerpt.pdf"))

cv = PdfReader(src / "Personel/AlternanceCV-00.pdf")
profile = cv.pages[0].images[0].image
webp(profile, "personal/portrait.webp", 252)
email = re.search(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", cv.pages[0].extract_text())
if email is None:
    raise ValueError("The approved contact fields require the CV email.")
(content / "public-contact.json").write_text(json.dumps({
    "email": email.group(),
    "github": "https://github.com/YASSIR-5",
    "linkedin": "https://www.linkedin.com/in/yassir-aitali/",
    "cv": None
}, indent=2) + "\n", encoding="utf-8")

if args.erasmus_sheet:
    with Image.open(args.erasmus_sheet) as sheet:
        width, height = sheet.size
        for index in range(6):
            row, col = divmod(index, 3)
            result = sheet.crop((col*width//3+2, row*height//2+2,
                                 (col+1)*width//3-2, (row+1)*height//2-2))
            webp(result, f"erasmus/photo-{index+1}.webp", 720, 87)
