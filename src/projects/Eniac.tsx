"use client";

import { useEffect, useState } from "react";
import { copy } from "@/content/site";
import { useLanguage } from "@/components/SiteShell";
import { NextProject, ProjectHero, ScrollScene } from "@/components/ProjectLayout";
import ExplodedModel, { type InspectablePart } from "@/components/ExplodedModel";
import FlowExplorer, { type FlowStage } from "@/components/FlowExplorer";
import printPose from "@/content/evidence/eniac-print-pose.json";
import historyPose from "@/content/evidence/eniac-history-pose.json";
import stateMachine from "@/content/evidence/eniac-states.json";
import voicePipeline from "@/content/evidence/eniac-voice.json";

const media = "/media/eniac/";
const allPrintParts = {
  rear_panel: {
    label: copy("Panneau arrière", "Rear panel"),
    description: copy("Le panneau amovible ouvre l’accès à la cavité et au côté des connecteurs.", "The removable panel opens access to the cavity and connector side."),
  },
  main_body: {
    label: copy("Coque principale", "Main body"),
    description: copy("La coque imprimée comprend l’ouverture de l’écran et forme l’enveloppe principale.", "The printed shell forms the main enclosure and includes the display opening."),
  },
  bottom_tray: {
    label: copy("Plateau inférieur", "Bottom tray"),
    description: copy("Le plateau porte les appuis internes séparés de la coque dans le modèle.", "The tray carries the internal support geometry separated from the shell in the model."),
  },
};
const printParts: InspectablePart[] = Object.entries(allPrintParts).flatMap(([id, labels]) => {
  const part = printPose.components.find((entry) => entry.id === id);
  return part?.node && part.translationM ? [{ node: part.node, translationM: part.translationM, hotspotLocalM: part.hotspotLocalM, ...labels }] : [];
});
const olderLabels = {
  raspberry_pi: {
    label: copy("Raspberry Pi", "Raspberry Pi"),
    description: copy("Le Pi 3 Model A+ assure le pilotage. Sa pose est issue de l’assemblage historique.", "The Pi 3 Model A+ runs the control software. This placement comes from the historical assembly."),
  },
  lcd_module: {
    label: copy("Écran LCD", "LCD display"),
    description: copy("Le modèle LCD montre une référence ILI9341 de 2,8 pouces, 240 × 320.", "The LCD model shows a 2.8-inch 240 × 320 ILI9341 reference."),
  },
  speaker: {
    label: copy("Haut-parleur", "Speaker"),
    description: copy("Référence de haut-parleur 4 Ω / 3 W dans le fichier Fusion.", "The Fusion file contains a 4 Ω / 3 W speaker reference."),
  },
};
const olderParts: InspectablePart[] = [
  historyPose.parts.rear_panel, historyPose.parts.upper_shell, historyPose.parts.bottom_tray,
  historyPose.rootBodies.root_bodies__body3_0, historyPose.parts.lcd_module, historyPose.parts.raspberry_pi, historyPose.parts.speaker,
].map((part) => {
  const labels = olderLabels[part.node as keyof typeof olderLabels];
  return { node: part.node, translationM: part.translationM, hotspotLocalM: labels && "hotspotLocalM" in part ? part.hotspotLocalM : null, ...(labels ?? {label: copy("", ""), description: copy("", "")}) };
});

const faces = {
  idle: { label: copy("Veille", "Idle"), line: copy("Le mot-clé est détecté sur l’appareil.", "Wake-word detection runs on the device.") },
  listening: { label: copy("Écoute", "Listening"), line: copy("Le micro capture la demande vocale.", "The microphone captures the spoken request.") },
  thinking: { label: copy("Réflexion", "Thinking"), line: copy("Le contrôleur traite la transcription et décide vers quel service envoyer la demande.", "The controller handles the transcript and routes the request.") },
  searching: { label: copy("Recherche", "Searching"), line: copy("Une recherche distante peut compléter la réponse.", "A remote lookup can inform the reply.") },
  speaking: { label: copy("Réponse", "Speaking"), line: copy("La voix synthétisée déclenche l’animation de réponse.", "Synthesized speech triggers the reply animation.") },
  timer: { label: copy("Minuteur", "Timer"), line: copy("Le code actuel affiche l’état TIMER au format HH:MM:SS.", "The current code renders the TIMER state in HH:MM:SS.") },
  timer_ringing: { label: copy("Fin du minuteur", "Timer ringing"), line: copy("Deux images alternent à la fin du compte à rebours.", "Two sprites alternate when the countdown ends.") },
  music: { label: copy("Musique", "Music"), line: copy("L’affichage de lecture dépend de l’état du lecteur.", "The display follows playback state.") },
} as const;
type Face = keyof typeof faces;
const faceList = Object.keys(faces) as Face[];
const demos = {
  voice: ["idle","listening","thinking","speaking","idle"],
  timer: ["idle","listening","thinking","timer","timer_ringing","idle"],
  music: ["idle","listening","thinking","music"],
} satisfies Record<string, Face[]>;
type Demo = keyof typeof demos;

function StateMachineExplorer() {
  const { language } = useLanguage();
  const [face, setFace] = useState<Face>("idle");
  const [frame, setFrame] = useState(0);
  const [replay, setReplay] = useState<{ demo: Demo; step: number } | null>(null);
  const entry = stateMachine.nodes.find(({ id }) => id === face);
  const images = entry?.textureAssets?.map((path) => path.split("/").at(-1)).filter(Boolean) ?? [];
  const faceImage = images[frame % Math.max(images.length, 1)] ?? "Idle.png";
  const transition = stateMachine.edges.find((edge) => edge.source === face && edge.target !== "wake_sources" && edge.target !== face);
  useEffect(() => {
    if (images.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const clock = setInterval(() => setFrame((value) => value + 1), face === "idle" ? 2800 : 360);
    return () => clearInterval(clock);
  }, [face, images.length]);
  useEffect(() => {
    if (!replay) return;
    const sequence = demos[replay.demo];
    if (replay.step >= sequence.length - 1) return;
    const timer = setTimeout(() => {
      setFrame(0);
      setFace(sequence[replay.step + 1]);
      setReplay({ demo: replay.demo, step: replay.step + 1 });
    }, face === "timer" ? 1600 : 1150);
    return () => clearTimeout(timer);
  }, [replay, face]);
  const start = (demo: Demo) => {
    const sequence = demos[demo];
    const next = replay?.demo === demo ? (replay.step + 1) % sequence.length : 0;
    setFrame(0);
    setFace(sequence[next]);
    setReplay({ demo, step: next });
  };
  return <div className="state-console">
    <div className="lcd-shell"><div className="lcd-screen">
      <img src={media + "faces/" + faceImage} alt={faces[face].label[language]} loading="lazy" />
      {face === "timer" && <span className="lcd-timer">00:01:00</span>}
    </div></div>
    <div className="state-copy">
      <div className="small-label">{copy("État affiché", "Display state")[language]}</div>
      <h3 aria-live="polite">{faces[face].label[language]}</h3>
      <p>{faces[face].line[language]}</p>
      {language === "en" && transition && face === "listening" && <small>{transition.condition}</small>}
      <div className="chip-row">{faceList.map((entry) => <button key={entry} className="chip" aria-pressed={face === entry} onClick={() => { setReplay(null); setFrame(0); setFace(entry); }}>{faces[entry].label[language]}</button>)}</div>
      <div className="chip-row state-actions">
        <button className="button primary" onClick={() => start("voice")}>{copy("Rejouer une demande", "Replay a request")[language]}</button>
        <button className="chip" onClick={() => start("timer")}>{copy("Rejouer le minuteur", "Replay timer")[language]}</button>
        <button className="chip" onClick={() => start("music")}>{copy("Rejouer la musique", "Replay music")[language]}</button>
      </div>
    </div>
  </div>;
}

const device = copy("Sur le Pi", "On the Pi");
const remote = copy("Service distant", "Remote service");
const voiceStages: FlowStage[] = [
  { id: "wake", label: copy("Mot-clé", "Wake word"), description: copy("OpenWakeWord ONNX détecte l’appel sur le Pi.", "OpenWakeWord ONNX detects the wake word on the Pi."), zone: device, coordinate: [9, 33] },
  { id: "capture", label: copy("Capture", "Capture"), description: copy("Le son est capturé à 48 kHz, puis préparé à 16 kHz pour la transcription.", "Audio is captured at 48 kHz, then prepared at 16 kHz for transcription."), zone: device, coordinate: [25, 33] },
  { id: "transcribe", label: copy("Groq Whisper", "Groq Whisper"), description: copy("Whisper large v3 transcrit la demande.", "Whisper large v3 transcribes the request."), zone: remote, coordinate: [41, 33] },
  { id: "route", label: copy("Routage", "Router"), description: copy("Le contrôleur choisit une commande locale, une réponse par le modèle, ou une demande de lecture.", "The controller chooses a local command, model reply, or playback request."), zone: device, coordinate: [57, 33] },
  { id: "llm", label: copy("GPT-OSS", "GPT-OSS"), description: copy("Les parcours conversationnels utilisent Groq GPT-OSS 20B ou 120B. La recherche peut compléter une réponse.", "Conversation routes use Groq GPT-OSS 20B or 120B. Lookup can inform a reply."), zone: remote, coordinate: [74, 16] },
  { id: "synthesis", label: copy("Edge TTS", "Edge TTS"), description: copy("Edge TTS synthétise la voix. Le lecteur mpg123 transmet la réponse audio.", "Edge TTS synthesizes speech. mpg123 plays the audio response."), zone: remote, coordinate: [90, 33] },
  { id: "utility", label: copy("Minuteur", "Timer"), description: copy("Le minuteur et le Pomodoro sont gérés par le contrôleur local.", "The local controller manages the timer and Pomodoro."), zone: device, coordinate: [74, 56] },
  { id: "music", label: copy("Lecture", "Playback"), description: copy("La lecture et la file sont pilotées localement. Un morceau absent du cache peut demander un accès réseau.", "Playback and the queue are controlled locally. An uncached track can require network access."), zone: device, coordinate: [74, 84] },
].map((stage) => ({ ...stage, coordinate: stage.coordinate as [number, number] }));
const voiceEdges = [
  ...voicePipeline.edges.filter(({ source, target }) => ["wake", "capture", "transcribe", "route"].includes(source) && ["wake", "capture", "transcribe", "route"].includes(target)),
  { source: "capture", target: "transcribe" }, { source: "transcribe", target: "route" },
  { source: "route", target: "llm" }, { source: "llm", target: "synthesis" }, { source: "route", target: "utility" }, { source: "route", target: "music" },
].filter((edge, index, list) => list.findIndex(({ source, target }) => source === edge.source && target === edge.target) === index);
const sourceDiagrams = [
  { file: "Voice_Pipeline", label: copy("Chaîne vocale", "Voice pipeline") },
  { file: "LLM_Integration", label: copy("Intégration du LLM", "LLM integration") },
  { file: "Music_Playback", label: copy("Lecture musicale", "Music playback") },
];

export default function Eniac() {
  const { language } = useLanguage();
  return <>
    <ProjectHero slug="eniac" label={copy("Projet personnel · systèmes embarqués", "Personal project · embedded systems")}
      title={copy("ENIAC", "ENIAC")} lead={copy("Un robot assistant vocal conçu autour d’un Raspberry Pi.", "An intelligent voice assistant robot built around a Raspberry Pi.")}>
      <ExplodedModel hero source={media + "ENIAC_Enclosure_Preview.glb"} reveal={printPose.camera.reveal} exploded={printPose.camera.exploded} still={media + "hero.webp"} />
    </ProjectHero>

    <ScrollScene label={copy("Vue d’ensemble", "Engineering overview")} title={copy("Du boîtier à la voix", "From enclosure to voice")}
      description={copy("J’ai conçu le boîtier et développé le contrôleur Python. Le robot associe un écran expressif, une détection locale du mot-clé et des services de parole distants.", "I designed the enclosure and developed the Python controller. ENIAC pairs an expressive display and local wake-word detection with remote speech services.")}>
      <div className="fact-strip">
        <div><strong>Pi 3 A+</strong><span>Raspberry Pi</span></div>
        <div><strong>2.8″</strong><span>ILI9341 · SPI</span></div>
        <div><strong>240 × 320</strong><span>{copy("Résolution native", "Native resolution")[language]}</span></div>
        <div><strong>Python</strong><span>{copy("Contrôleur", "Controller")[language]}</span></div>
      </div>
    </ScrollScene>

    <ScrollScene id="enclosure" label={copy("CAO · aperçu d’impression", "CAD · print preview")}
      title={copy("Trois pièces. Un boîtier.", "Three parts. One enclosure.")}
      description={copy("Faites défiler pour séparer le panneau arrière, la coque et le plateau inférieur. Le mouvement illustre le modèle CAO. Les dégagements physiques restent à valider.", "Scroll to separate the rear panel, shell and bottom tray. The movement illustrates the CAD model. Physical clearances still need verification.")}>
      <ExplodedModel scroll source={media + "ENIAC_Enclosure_Preview.glb"} parts={printParts} reveal={printPose.camera.reveal} exploded={printPose.camera.exploded} focusCamera={printPose.camera.inspect} still={media + "hero.webp"} separated={media + "exploded.webp"} />
    </ScrollScene>

    <ScrollScene label={copy("CAO · 8 novembre 2026", "CAD · 8 November 2026")}
      title={copy("Une étude d’assemblage", "An assembly study")}
      description={copy("Cette révision Fusion positionne le Pi, l’écran et le haut-parleur. Elle documente une étude datée. L’installation physique finale reste à vérifier.", "This Fusion revision places the Pi, display and speaker. It documents a dated study. Final physical installation remains unverified.")}>
      <ExplodedModel source={media + "ENIAC_Nov08_Registered_Assembly.glb"} parts={olderParts} reveal={historyPose.camera.reveal} exploded={historyPose.camera.exploded} focusCamera={historyPose.camera.electronics} still={media + "cutaway.webp"} separated={media + "cutaway.webp"} />
    </ScrollScene>

    <ScrollScene label={copy("Architecture logicielle", "Software architecture")} title={copy("Du signal à la réponse", "From signal to response")}
      description={copy("La détection et le routage s’exécutent sur le Pi. La conversation, la transcription et la synthèse vocale utilisent des services distants.", "Wake detection and routing run on the Pi. Conversation, transcription, and speech synthesis use remote services.")}>
      <FlowExplorer title={copy("Chaîne vocale", "Voice pipeline")} stages={voiceStages} edges={voiceEdges} />
      <details className="source-diagrams">
        <summary>{copy("Schémas d’origine · voix, LLM et lecture", "Source diagrams · voice, LLM, and playback")[language]}</summary>
        <div>{sourceDiagrams.map(({ file, label }) => <figure key={file}><img src={media + file + ".svg"} alt={label[language]} loading="lazy" /><figcaption>{label[language]}</figcaption></figure>)}</div>
      </details>
    </ScrollScene>

    <ScrollScene title={copy("Machine à états", "State machine")} description={copy("Rejouez les transitions à partir des sprites d’origine. La démonstration utilise un scénario contrôlé.", "Replay transitions using the original sprites. The demonstration follows a controlled script.")}>
      <StateMachineExplorer />
    </ScrollScene>

    <ScrollScene title={copy("Sur le banc", "On the bench")} description={copy("La photographie montre l’écran alimenté pendant un test. La boucle vidéo montre l’animation logicielle du lecteur.", "The photograph shows the powered display during a bench test. The loop shows the music player's software animation.")}>
      <div className="evidence-grid eniac-evidence">
        <figure><img src={media + "bench.webp"} alt={copy("Écran ENIAC sur le banc, affichant 00:01", "ENIAC bench display reading 00:01")[language]} loading="lazy" /><figcaption>{copy("Photographie du banc d’essai", "Bench test photograph")[language]}</figcaption></figure>
        <figure><video controls playsInline preload="none" poster={media + "faces/Music.png"} src={media + "music-loop.mp4"} /><figcaption>{copy("Boucle logicielle · sans audio", "Software loop · silent")[language]}</figcaption></figure>
      </div>
      <div className="evidence-grid enclosure-views">
        <figure><img src={media + "front.webp"} alt={copy("Face avant du boîtier", "Front view of the enclosure")[language]} loading="lazy" /><figcaption>{copy("CAO · face avant", "CAD · front view")[language]}</figcaption></figure>
        <figure><img src={media + "rear.webp"} alt={copy("Face arrière du boîtier", "Rear view of the enclosure")[language]} loading="lazy" /><figcaption>{copy("CAO · face arrière", "CAD · rear view")[language]}</figcaption></figure>
      </div>
      <div className="chip-row evidence-links"><a className="chip" href="https://github.com/YASSIR-5/Eniac-desk-robot" rel="noreferrer" target="_blank">{copy("Dépôt du projet", "Project repository")[language]}</a></div>
    </ScrollScene>
    <NextProject current="eniac" />
  </>;
}
