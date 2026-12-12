"use client";

import { useState } from "react";
import { copy } from "@/content/site";
import { useLanguage } from "@/components/SiteShell";
import { NextProject, ProjectHero, ScrollScene } from "@/components/ProjectLayout";
import { TelemetryExplorer } from "@/components/TelemetryExplorer";
import FlowExplorer, { type FlowStage } from "@/components/FlowExplorer";
import { MediaLightbox, type MediaItem } from "@/components/MediaLightbox";
import architecture from "@/content/evidence/bleu-architecture.json";
import replay from "@/content/evidence/bleu-replay.json";
import timeline from "@/content/evidence/bleu-timeline.json";

const media = "/media/bleu/";
const implemented = copy("Implémenté", "Implemented");
const remote = copy("Distant", "Remote");
const local = copy("Proposé · local", "Proposed · local");
const architectureNodes: Record<string, Omit<FlowStage, "id">> = {
  browser: { label: copy("Entrée", "Input"), description: copy("L’astronaute parle ou saisit son message dans l’application.", "The astronaut speaks or types a message in the app."), zone: implemented, coordinate: [9, 52] },
  api: { label: copy("FastAPI", "FastAPI"), description: copy("L’API contrôle le rôle et orchestre la session.", "The API checks the role and orchestrates the session."), zone: implemented, coordinate: [24, 52] },
  context: { label: copy("Contexte", "Context"), description: copy("Le contexte combine le profil, le jour de mission, des mesures sélectionnées et l’historique récent.", "Context combines the profile, mission day, selected readings, and recent history."), zone: implemented, coordinate: [40, 32] },
  groq: { label: copy("GPT-OSS 20B", "GPT-OSS 20B"), description: copy("Le modèle openai/gpt-oss-20b répond via Groq. Le contexte est fourni à l’inférence.", "The openai/gpt-oss-20b model answers through Groq using context supplied at inference time."), zone: remote, coordinate: [58, 24] },
  fallback: { label: copy("Secours", "Fallback"), description: copy("Des règles et des réponses prédéfinies prennent le relais en l’absence du service. Les captures utilisent ce parcours.", "Rules and prepared replies take over when the service is unavailable. The captures use this path."), zone: implemented, coordinate: [42, 75] },
  reply: { label: copy("Réponse", "Response"), description: copy("L’interface affiche la réponse. La synthèse vocale est un service distant optionnel.", "The interface displays the reply. Speech synthesis is an optional remote service."), zone: implemented, coordinate: [77, 29] },
  report: { label: copy("Rapport", "Report"), description: copy("La fin explicite du dialogue produit un rapport à base de règles. La transmission Terre est simulée.", "Ending the check-in explicitly produces a rule-based report. Earth transmission is simulated."), zone: implemented, coordinate: [68, 78] },
  localvoice: { label: copy("Voix locale", "Local voice"), description: copy("Transcription et synthèse locales envisagées.", "Proposed local transcription and synthesis."), zone: local, coordinate: [20, 75] },
  ollama: { label: copy("Ollama + Qwen", "Ollama + Qwen"), description: copy("Essai séparé avec qwen3.5:9b-q8_0, rapporté par Yassir. L’intégration et les performances restent à vérifier.", "Yassir reported a separate qwen3.5:9b-q8_0 experiment. Integration and performance remain unverified."), zone: local, coordinate: [58, 54] },
};
const currentIds = ["browser", "api", "context", "groq", "fallback", "reply", "report"];
const futureIds = ["browser", "context", "localvoice", "ollama", "reply"];
const flow = (ids: string[]) => ids.filter((id) => architecture.nodes.some((node) => node.id === id)).map((id) => ({ id, ...architectureNodes[id] }));
const currentEdges = architecture.edges.filter((edge) => edge.status === "implemented");
const futureEdges = architecture.edges.filter((edge) => edge.status === "proposed");
const collaborators = ["Elian Marzari", "Irmak Avci", "Victor Delannoy", "Adam Khalloufi", "Yassir Ait Ali"];
const slideNames = [
  copy("Problème", "Problem"), copy("Solution", "Solution"), copy("Engagement", "Engagement"),
  copy("Tableau de bord", "Dashboard"), copy("Perspectives", "Future direction"), copy("Équipe", "Team"),
];
const slides: MediaItem[] = slideNames.map((name, i) => ({ image: media + `slide-0${i + 1}.webp`, alt: name, caption: name }));
const screens = {
  physical: { image: "dashboard", label: copy("Vue physique", "Physical view"), mobile: true },
  mental: { image: "mental", label: copy("Vue mentale", "Mental wellbeing view"), mobile: true },
  assistant: { image: "assistant", label: copy("Assistant", "Assistant"), mobile: false },
  reports: { image: "reports", label: copy("Rapports", "Reports"), mobile: false },
  crew: { image: "crew", label: copy("Équipage", "Crew"), mobile: false },
} as const;
type Screen = keyof typeof screens;
const steps = [
  { title: copy("Début de session", "Session opens"), image: "assistant", mascot: "idle" },
  { title: copy("Le suivi", "Follow-up"), image: "reply", mascot: "thinking" },
  { title: copy("Rapport et fin", "Report and close"), image: "complete", mascot: "happy" },
];

export default function Bleu() {
  const { language } = useLanguage();
  const [screen, setScreen] = useState<Screen>("physical");
  const [mobile, setMobile] = useState(false);
  const [proposed, setProposed] = useState(false);
  const [turn, setTurn] = useState(0);
  const [slide, setSlide] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const visible = screens[screen];
  const screenshot = media + visible.image + (mobile && visible.mobile ? "-mobile" : "") + ".webp";

  return <>
    <ProjectHero slug="bleu" label={copy("NASA Space Apps Challenge · Hackathon", "NASA Space Apps Challenge · Hackathon")}
      title={copy("BLEU", "BLEU")} lead={copy("Un assistant IA pour la santé des astronautes, développé en équipe lors d’un hackathon de 48 heures.", "An AI health companion for astronauts, built by a team during a 48-hour hackathon.")}
      image={media + "earthrise.webp"} alt={copy("Lever de Terre, photographie NASA Apollo 8", "Earthrise, NASA Apollo 8 photograph")}>
      <div className="bleu-hero-data"><span>48 h</span><small>{copy("Durée du hackathon", "Hackathon duration")[language]}</small></div>
      <p className="image-credit">NASA · AS08-14-2383</p>
    </ProjectHero>

    <ScrollScene label={copy("Le défi", "The challenge")} title={copy("Prendre des nouvelles en mission", "Checking in during a mission")}
      description={copy("Comment faciliter le suivi physique et mental d’un équipage en mission de longue durée ? Nous avons exploré un entretien court couplé à un tableau de bord. Les délais de communication ont motivé une piste d’inférence locale.", "How can a crew keep track of physical and mental wellbeing on a long mission? We explored a short conversation paired with a dashboard. Communication delays motivated an investigation of local inference.")}>
      <div className="mission-media">
        <video controls playsInline preload="none" poster={media + "dashboard.webp"} src={media + "hero-loop-silent.mp4"} />
        <p className="media-caption">{copy("Extrait promotionnel d’origine · sans audio", "Original promotional excerpt · silent")[language]}</p>
      </div>
    </ScrollScene>

    <ScrollScene label={copy("Prototype", "Prototype")} title={copy("L’application", "The application")}
      description={copy("Captures du prototype relancé localement, avec des données d’équipage fictives.", "Captures from a local run of the prototype with fictional crew data.")}>
      <div className="app-showcase">
        <div className="app-toolbar">
          <div className="chip-row">{(Object.keys(screens) as Screen[]).map((id) => <button key={id} className="chip" aria-pressed={screen === id} onClick={() => { setScreen(id); if (!screens[id].mobile) setMobile(false); }}>{screens[id].label[language]}</button>)}</div>
          {visible.mobile && <div className="chip-row"><button className="chip" aria-pressed={!mobile} onClick={() => setMobile(false)}>{copy("Bureau", "Desktop")[language]}</button><button className="chip" aria-pressed={mobile} onClick={() => setMobile(true)}>Mobile</button></div>}
        </div>
        <figure className={`app-shot ${mobile ? "is-mobile" : ""}`}><img key={screenshot} src={screenshot} alt={visible.label[language]} loading="lazy" /></figure>
        <details><summary>{copy("Voir le parcours enregistré", "Watch the recorded walkthrough")[language]}</summary>
          <video controls playsInline preload="none" poster={media + "dashboard.webp"} src={media + "application-walkthrough.mp4"} />
        </details>
      </div>
    </ScrollScene>

    <ScrollScene title={copy("Signaux de l’équipage", "Crew signals")}
      description={copy("Explorez les unités et agrégations des séries du prototype. Les notes de bien-être servent d’illustration de portfolio.", "Explore the prototype's units and time aggregations. The wellbeing ratings are portfolio illustrations.")}>
      <TelemetryExplorer />
    </ScrollScene>

    <ScrollScene label={copy("Système d’IA", "AI system")} title={copy("Le parcours d’inférence", "The inference path")}
      description={copy("L’application actuelle appelle Groq. Un moteur de secours déterministe reste disponible. La piste locale correspond à une proposition distincte issue d’un essai Ollama.", "The current app calls Groq and can use a deterministic fallback. The proposed local design comes from a separate Ollama experiment.")}>
      <div className="chip-row view-toggle">
        <button className="chip" aria-pressed={!proposed} onClick={() => setProposed(false)}>{copy("Système actuel", "Current system")[language]}</button>
        <button className="chip" aria-pressed={proposed} onClick={() => setProposed(true)}>{copy("Piste locale proposée", "Proposed local design")[language]}</button>
      </div>
      <FlowExplorer key={String(proposed)} stages={flow(proposed ? futureIds : currentIds)} edges={proposed ? futureEdges : currentEdges} title={copy("Architecture IA BLEU", "BLEU AI architecture")} />
      <details className="source-diagrams">
        <summary>{copy("Voir le schéma d’architecture d’origine", "View the source architecture diagram")[language]}</summary>
        <div>
          <img src={media + (proposed ? "02-proposed-local-architecture.svg" : "01-current-inference-pipeline.svg")} alt={copy("Schéma d’architecture BLEU", "BLEU architecture diagram")[language]} loading="lazy" />
          {!proposed && <img src={media + "03-health-alert-report-logic.svg"} alt={copy("Règles de rapport et de signalement", "Reporting and alert rules")[language]} loading="lazy" />}
        </div>
      </details>
    </ScrollScene>

    <ScrollScene label={copy("Rejeu enregistré", "Recorded replay")} title={copy("Un entretien avec BLEU", "A BLEU check-in")}
      description={copy("Rejeu du mode de secours déterministe, avec des données fictives. Les messages en anglais proviennent de l’enregistrement d’origine.", "Recorded replay of the deterministic fallback with fictional data. The messages are preserved from the original capture.")}>
      <div className="replay-grid">
        <figure><img key={turn} src={media + steps[turn].image + ".webp"} alt={steps[turn].title[language]} loading="lazy" /></figure>
        <div className="replay-console">
          <img className="mascot" src={media + `mascot-${steps[turn].mascot}.svg`} alt="" />
          <p className="small-label">{steps[turn].title[language]}</p>
          <p aria-live="polite" lang="en">{replay.responses[turn].reply}</p>
          {replay.responses[turn].generated_report && <p className="replay-status">{copy("Rapport généré · envoi Terre simulé · série de 0 à 1", "Report generated · simulated Earth transmission · streak from 0 to 1")[language]}</p>}
          <div className="chip-row">{steps.map((step, index) => <button key={index} className="chip" aria-pressed={index === turn} onClick={() => setTurn(index)}>{step.title[language]}</button>)}</div>
        </div>
      </div>
      <details className="demo-video"><summary>{copy("Voir l’entretien enregistré", "Watch the recorded check-in")[language]}</summary>
        <video controls playsInline preload="none" poster={media + "assistant.webp"} src={media + "check-in-walkthrough.mp4"} />
      </details>
    </ScrollScene>

    <ScrollScene title={copy("Cinq personnes, 48 heures", "Five people, 48 hours")}
      description={copy("J’ai piloté l’intégration du LLM et contribué au développement de l’application et de son interface. BLEU est le travail d’une équipe de cinq personnes.", "I led LLM integration and contributed to the application and its interface. BLEU is the work of a five-person team.")}>
      <div className="fact-strip"><div><strong>48 h</strong><span>Hackathon</span></div><div><strong>5</strong><span>{copy("Membres de l’équipe", "Team members")[language]}</span></div><div><strong>{timeline.commits.length}</strong><span>Commits</span></div><div><strong>27 h 20</strong><span>{copy("Fenêtre de commits", "Commit window")[language]}</span></div></div>
      <ul className="crew-list">{collaborators.map((name) => <li key={name}>{name}</li>)}</ul>
      <details><summary>{copy("Chronologie des commits · 14–15 novembre 2026", "Commit timeline · 14–15 November 2026")[language]}</summary>
        <ol className="commit-list">{timeline.commits.map((commit) => <li key={commit.sha}><time dateTime={commit.timestamp}>{commit.timestamp.slice(8, 10) + " Nov · " + commit.timestamp.slice(11, 16)}</time><span>{commit.author}</span><span lang="en">{commit.subject}</span></li>)}</ol>
      </details>
    </ScrollScene>

    <ScrollScene title={copy("La présentation originale", "The original presentation")}>
      <div className="slide-show">
        <button className="image-button" onClick={() => setLightbox(slide)} aria-label={copy("Agrandir la diapositive", "Enlarge slide")[language]}><img src={slides[slide].image} alt={slides[slide].alt[language]} loading="lazy" /></button>
        <div className="chip-row">
          {slides.map(({ alt }, i) => <button key={i} className="chip" aria-pressed={slide === i} onClick={() => setSlide(i)}>{alt[language]}</button>)}
        </div>
      </div>
      <MediaLightbox items={slides} active={lightbox} onChange={setLightbox} />
      <div className="chip-row evidence-links">
        <a className="chip" href={media + "pulsar.pdf"} download>{copy("Présentation PDF", "Presentation PDF")[language]}</a>
        <a className="chip" href="https://github.com/kha-adam/nasa-health/tree/fefcfdaa8fea41bdb1a41cca6447428302643e5f" target="_blank" rel="noreferrer">{copy("Code source de référence", "Pinned source code")[language]}</a>
      </div>
    </ScrollScene>
    <NextProject current="bleu" />
  </>;
}
