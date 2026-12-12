"use client";

import dynamic from "next/dynamic";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Component, useCallback, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cameFromHome, eniacTransitionRules } from "@/components/eniac-return";
import { useLanguage } from "@/components/SiteShell";
import { homeMedia, homeProjects } from "@/content/home";
import { copy, type Language } from "@/content/site";
import {
  activeMoment, components, eniacCover, eniacMedia, eniacRepository, introduction,
  prototypePhotos, voiceSteps, type Moment,
} from "./eniac-content";
import "./eniac.css";

const Canvas = dynamic(() => import("./EniacAssemblyCanvas"), { ssr: false });
const motionAllowed = "(prefers-reduced-motion: no-preference)";
const engineeringTitle = copy("Pensé dans les moindres détails.", "Designed down to the details.");
const assembledTitle = copy("Des composants à un système complet.", "From individual components to a complete system.");
const modelLabel = copy("Fusion V3 · Références électroniques", "Fusion V3 · Electronics fit references");
const websiteProjects = homeProjects.filter(({ slug }) => slug !== "eniac");

class CanvasFallback extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function AssemblyNotes({ language, moment }: { language: Language; moment: Moment }) {
  const component = moment === "assembled" || moment === "return" ? null : components[moment];
  if (!component) {
    return <h2 className="eniac-assembly__heading">{(moment === "return" ? assembledTitle : engineeringTitle)[language]}</h2>;
  }
  return <>
    <p className="eniac-eyebrow">{component.name[language]}</p>
    <h3 className="eniac-assembly__heading">{component.heading[language]}</h3>
    <p className="eniac-assembly__description">{component.text[language]}</p>
  </>;
}

function Engineering({ language }: { language: Language }) {
  const scene = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const notes = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const redraw = useRef<(() => void) | null>(null);
  const leader = useRef<SVGPathElement>(null);
  const point = useRef<SVGCircleElement>(null);
  const [requestModel, setRequestModel] = useState(false);
  const [status, setStatus] = useState<"waiting" | "ready" | "fallback">("waiting");
  const [active, setActive] = useState<Moment>("assembled");
  const onLoad = useCallback((ready: boolean) => setStatus(ready ? "ready" : "fallback"), []);
  const onFailure = useCallback(() => onLoad(false), [onLoad]);

  useLayoutEffect(() => {
    const element = scene.current;
    const pinned = stage.current;
    if (!element || !pinned) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(motionAllowed, () => {
      pinned.dataset.motion = "true";
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if ("WebGL2RenderingContext" in window) setRequestModel(true);
        else onFailure();
      }, { rootMargin: "0px 0px -14% 0px" });
      observer.observe(element);
      const playhead = { value: 0 };
      let rendered: Moment = "assembled";
      gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: pinned, start: "top top", end: () => `+=${pinned.offsetHeight * (innerWidth < 760 ? 2.85 : 3.65)}`,
          pin: true, scrub: true, invalidateOnRefresh: true,
        },
        onUpdate() {
          const current = playhead.value;
          progress.current = current;
          const moment = activeMoment(current);
          if (moment !== rendered) {
            rendered = moment;
            setActive(moment);
          }
          pinned.style.setProperty("--assembly-progress", String(current));
          redraw.current?.();
        },
      }).to(playhead, { value: 1 });
      gsap.to(pinned, {
        "--handoff": 1, ease: "none",
        scrollTrigger: { trigger: element, start: "top 94%", end: "top top", scrub: true },
      });
      return () => {
        observer.disconnect();
        delete pinned.dataset.motion;
        pinned.style.removeProperty("--assembly-progress");
        progress.current = 0;
        setActive("assembled");
        setRequestModel(false);
        setStatus("waiting");
      };
    });
    return () => media.revert();
  }, [onFailure]);

  useLayoutEffect(() => {
    if (!notes.current || !window.matchMedia(motionAllowed).matches) return;
    const context = gsap.context(() => {
      gsap.fromTo(notes.current, { opacity: .48, y: 12 }, { opacity: 1, y: 0, duration: .3, ease: "power2.out" });
    });
    return () => context.revert();
  }, [active, language]);

  return <section className="eniac-engineering" id="eniac-engineering" ref={scene} aria-label={engineeringTitle[language]}>
    <div className="eniac-assembly" ref={stage} data-status={status} data-moment={active}>
      <div className="eniac-assembly__visual" aria-hidden="true">
        <img className="eniac-assembly__poster" src={eniacCover} alt="" width={2560} height={1440} />
        {requestModel && status !== "fallback" && <div className="eniac-assembly__canvas">
          <CanvasFallback onFailure={onFailure}><Canvas frame={progress} redraw={redraw} leader={leader} point={point} onLoad={onLoad} /></CanvasFallback>
        </div>}
        <svg className="eniac-assembly__leader" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path ref={leader} fill="none" vectorEffect="non-scaling-stroke" />
          <circle ref={point} r="3.7" opacity="0" />
        </svg>
      </div>
      <div className="eniac-assembly__editorial" ref={notes}>
        <AssemblyNotes language={language} moment={active} />
      </div>
      <p className="eniac-assembly__source">{modelLabel[language]}</p>
      <div className="eniac-assembly__progress" aria-hidden="true" />
    </div>
    <div className="eniac-assembly__alternative">
      <h2>{assembledTitle[language]}</h2>
      <dl>{Object.values(components).map(({ name, text }) =>
        <div key={name.en}><dt>{name[language]}</dt><dd>{text[language]}</dd></div>)}</dl>
    </div>
  </section>;
}

export default function Eniac() {
  const { language } = useLanguage();
  const route = useRef<HTMLDivElement>(null);
  const [voice, setVoice] = useState(0);

  useLayoutEffect(() => {
    const page = route.current;
    if (!page) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const elements = gsap.utils.selector(page);
    media.add(motionAllowed, () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo(elements(".eniac-hero__art img"), { scale: 1.055, opacity: .25 }, { scale: 1, opacity: 1, duration: .86 }, 0)
        .fromTo(elements(".eniac-hero [data-masked]"), { yPercent: 110 }, { yPercent: 0, duration: .69, stagger: .08 }, .06)
        .fromTo(elements(".eniac-hero__description p"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, stagger: .08, duration: .42 }, .35)
        .fromTo(elements(".eniac-hero__cue"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35 }, .62);
      gsap.to(elements(".eniac-hero__art img"), {
        yPercent: 9, ease: "none",
        scrollTrigger: { trigger: elements(".eniac-hero")[0], start: "top top", end: "bottom top", scrub: true },
      });
      const voiceFlow = elements(".eniac-voice")[0];
      gsap.to(voiceFlow, {
        "--voice-progress": 1, ease: "none",
        scrollTrigger: {
          trigger: voiceFlow, start: "top 58%", end: "bottom 48%", scrub: true,
          onUpdate: ({ progress }) => setVoice(Math.min(Math.floor(progress * voiceSteps.length), voiceSteps.length - 1)),
        },
      });
      elements(".eniac-prototype__figure").forEach((photo, index) => {
        gsap.fromTo(photo, { clipPath: "inset(0 0 100% 0)", y: 24 + index * 6 },
          { clipPath: "inset(0 0 0% 0)", y: 0, ease: "none",
            scrollTrigger: { trigger: photo, start: "top 99%", end: "top 64%", scrub: true } });
      });
      return () => setVoice(0);
    });
    return () => media.revert();
  }, []);

  return <div className="eniac-showcase" ref={route}>
    <style>{eniacTransitionRules}</style>
    <a className="eniac-back" href="/" aria-label={copy("Retour à l’accueil", "Back to homepage")[language]} onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !cameFromHome()) return;
      event.preventDefault();
      history.back();
    }}><ArrowLeft size={23} strokeWidth={1.55} aria-hidden="true" /></a>

    <section className="eniac-hero" aria-labelledby="eniac-title">
      <div className="eniac-hero__art" aria-hidden="true">
        <img src={eniacCover} alt="" width={2560} height={1440} fetchPriority="high" />
      </div>
      <div className="eniac-hero__copy">
        <h1 className="eniac-mask" id="eniac-title"><span data-masked>ENIAC<span className="eniac-period">.</span></span></h1>
        <p className="eniac-mask eniac-hero__subtitle"><span data-masked>{copy("Un assistant intelligent, conçu de zéro.", "An intelligent assistant, built from scratch.")[language]}</span></p>
        <div className="eniac-hero__description">{introduction.map((text) => <p key={text.en}>{text[language]}</p>)}</div>
      </div>
      <a className="eniac-hero__cue" href="#eniac-engineering" aria-label={copy("Découvrir la conception", "Explore the engineering")[language]}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
          const assembly = document.getElementById("eniac-engineering");
          if (!assembly) return;
          event.preventDefault();
          assembly.scrollIntoView({ behavior: matchMedia(motionAllowed).matches ? "smooth" : "instant" });
        }}>
        <ArrowDown size={20} strokeWidth={1.5} aria-hidden="true" />
      </a>
    </section>

    <Engineering language={language} />

    <section className="eniac-voice" aria-labelledby="eniac-voice-title">
      <div className="eniac-voice__copy">
        <h2 id="eniac-voice-title">{copy("Bien plus qu’un simple boîtier.", "More than just an enclosure.")[language]}</h2>
        <p>{copy("Développé en Python, ENIAC combine la reconnaissance vocale, les services d’intelligence artificielle et la synthèse vocale pour interagir avec son utilisateur.",
          "Developed in Python, ENIAC combines speech recognition, artificial intelligence services and text-to-speech to interact with its user.")[language]}</p>
        <p>{copy("Son écran affiche différentes expressions selon son état de fonctionnement, donnant une dimension plus expressive aux interactions.",
          "Its display shows different expressions according to its operating state, making interactions more expressive.")[language]}</p>
        <p className="eniac-voice__services">{copy("Whisper et le traitement IA passent par Groq. La synthèse vocale utilise Edge TTS.",
          "Groq provides Whisper transcription and AI processing. Voice synthesis uses Edge TTS.")[language]}</p>
      </div>
      <figure className="eniac-voice__interface" aria-hidden="true">
        {voiceSteps.map(({ face, label }, i) => <img key={face} src={`${eniacMedia}faces/${face}`} width={320} height={240}
          alt="" title={label[language]} loading="lazy" decoding="async" data-face-active={i === voice} />)}
      </figure>
      <ol className="eniac-voice__flow" aria-label={copy("Parcours de la voix", "Voice pipeline")[language]}>
        {voiceSteps.map(({ label }, i) => <li key={label.en} data-step-active={i === voice}>
          <span>{label[language]}</span>{i < voiceSteps.length - 1 && <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />}
        </li>)}
      </ol>
    </section>

    <section className="eniac-prototype" aria-labelledby="eniac-prototype-title">
      <div className="eniac-prototype__intro">
        <p className="eniac-eyebrow">ENIAC · Version 01</p>
        <h2 id="eniac-prototype-title">{copy("Du concept à la réalité.", "From concept to reality.")[language]}</h2>
        <p>{copy("Un premier prototype fonctionnel réunissant la conception 3D, l’électronique, la programmation et l’intelligence artificielle.",
          "A functional first prototype bringing together 3D design, electronics, programming and artificial intelligence.")[language]}</p>
      </div>
      <div className="eniac-prototype__photos">
        <svg className="eniac-photo-masks" width="0" height="0" aria-hidden="true"><defs>
          {prototypePhotos.map(({ file, clip }, index) => <clipPath key={file} id={`eniac-photo-${index}`} clipPathUnits="objectBoundingBox"><path d={clip} /></clipPath>)}
        </defs></svg>
        {prototypePhotos.map(({ file, width, height, alt }, index) =>
          <figure className="eniac-prototype__figure" key={file}><img src={`${eniacMedia}${file}`} alt={alt[language]}
            width={width} height={height} loading="lazy" decoding="async" style={{ clipPath: `url(#eniac-photo-${index})` }} /></figure>)}
      </div>
    </section>

    <section className="eniac-future" aria-labelledby="eniac-future-title">
      <p className="eniac-eyebrow">ENIAC · Version 02</p>
      <h2 id="eniac-future-title">{copy("La suite reste à construire.", "The next chapter is yet to be built.")[language]}</h2>
      <p>{copy("La prochaine version intégrera un boîtier repensé et une caméra, afin d’explorer de nouvelles possibilités autour de la vision par ordinateur, notamment la détection d’objets et la reconnaissance d’images.",
        "The next version will feature a redesigned enclosure and a camera to explore new possibilities in computer vision, including object detection and image recognition.")[language]}</p>
      <p className="eniac-future__soon">{copy("Prochainement.", "Coming soon.")[language]}</p>
      <a className="eniac-repo" href={eniacRepository} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" /></a>
    </section>

    <nav className="eniac-other" aria-label={copy("Autres projets", "Other projects")[language]}>
      <h2>{copy("Explorer les autres projets.", "Explore other projects.")[language]}</h2>
      <div className="eniac-other__rail">{websiteProjects.map(({ slug, cover, name, focal }) =>
        <a key={slug} href={`/${slug}/`}>
          <img alt="" width={2560} height={1440} loading="lazy" src={`${homeMedia}/${cover}/expanded.webp`} style={{ objectPosition: focal[1] }} />
          <span>{name[language]}</span>
        </a>)}</div>
    </nav>
  </div>;
}
