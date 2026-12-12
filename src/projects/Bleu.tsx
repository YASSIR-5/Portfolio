"use client";

import { ArrowUpRight } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShowcaseBack, ShowcaseCue, ShowcaseProjects } from "@/components/ProjectShowcaseNav";
import { projectTransitionRules } from "@/components/project-return";
import { useLanguage } from "@/components/SiteShell";
import { copy } from "@/content/site";
import "./bleu.css";

const media = "/media/bleu/";
const repository = "https://github.com/kha-adam/nasa-health";
const motionAllowed = "(prefers-reduced-motion: no-preference)";

const screens = [
  {
    desktop: "dashboard", mobile: "dashboard-mobile",
    title: copy("Le tableau de bord.", "The dashboard."),
    text: copy("Une vue d’ensemble des mesures de santé et de leur évolution pendant la mission.", "An overview of health indicators and how they change during the mission."),
  },
  {
    desktop: "assistant", mobile: "assistant-mobile",
    title: copy("Parler à BLEU.", "Talk to BLEU."),
    text: copy("L’astronaute peut ouvrir une conversation à la voix ou au clavier, avec des sous-titres à l’écran.", "The astronaut can start a conversation by voice or keyboard, with subtitles on screen."),
  },
  {
    desktop: "keyboard", mobile: "keyboard-mobile",
    title: copy("Prendre des nouvelles.", "Check in."),
    text: copy("Un échange guidé permet à l’astronaute de raconter sa journée et de faire le point sur son bien-être.", "A guided conversation lets the astronaut reflect on their day and check in on their well-being."),
  },
  {
    desktop: "mental", mobile: "mental-mobile",
    title: copy("Suivre les tendances.", "Follow the trends."),
    text: copy("Les vues physique et mentale replacent les mesures et les observations dans le contexte de la mission.", "The physical and mental views put readings and observations in the context of the mission."),
  },
  {
    desktop: "reports", mobile: "reports-focus",
    title: copy("Retrouver les bilans.", "Revisit the reports."),
    text: copy("Le prototype conserve les résumés des entretiens dans les rapports et simule leur transmission vers la Terre.", "The prototype keeps check-in summaries in the reports view and simulates their transmission to Earth."),
  },
];

export default function Bleu() {
  const { language } = useLanguage();
  const route = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!route.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const select = gsap.utils.selector(route.current);
    const motion = gsap.matchMedia();

    motion.add(motionAllowed, () => {
      const hero = select(".bleu-hero")[0];
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(select(".bleu-hero__art img"), { scale: .94, xPercent: 4, opacity: .25 }, { scale: 1, xPercent: 0, opacity: 1, duration: 1.12 }, 0)
        .fromTo(select(".bleu-hero [data-masked]"), { yPercent: 110 }, { yPercent: 0, duration: .74, stagger: .09 }, .1)
        .fromTo(select(".bleu-hero__text p, .bleu-hero__cue"), { opacity: 0, y: 13 }, { opacity: 1, y: 0, duration: .47, stagger: .085 }, .49);

      gsap.to(select(".bleu-hero__art"), { yPercent: 9, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });

      const earth = select(".bleu-challenge__earth")[0];
      gsap.fromTo(earth, { yPercent: -11, scale: .96 }, {
        yPercent: 9, scale: 1.03, ease: "none",
        scrollTrigger: { trigger: earth.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      });

      for (const scene of select("[data-bleu-reveal]")) {
        gsap.from(scene.querySelectorAll("[data-masked]"), {
          yPercent: 104, ease: "power3.out", duration: .73, stagger: .085,
          scrollTrigger: { trigger: scene, start: "top 80%", once: true },
        });
      }
      gsap.fromTo(select(".bleu-film__frame"), { clipPath: "inset(5% 7% 9%)", y: 34 }, {
        clipPath: "inset(0% 0% 0%)", y: 0, ease: "none",
        scrollTrigger: { trigger: select(".bleu-film__frame")[0], start: "top bottom", end: "top 57%", scrub: true },
      });
      gsap.fromTo(select(".bleu-contribution__figure"), { yPercent: 12, rotate: -6 }, {
        yPercent: -6, rotate: 0, ease: "none",
        scrollTrigger: { trigger: select(".bleu-contribution")[0], start: "top bottom", end: "bottom top", scrub: true },
      });

      const stage = select(".bleu-demo__stage")[0];
      const entries = select(".bleu-demo__entry");
      stage.dataset.motion = "";
      const track = { progress: 0 };
      const timeline = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: stage, start: "top top",
          end: () => `+=${stage.offsetHeight * (innerWidth < 760 ? 2.85 : 3.25)}`,
          pin: true, scrub: true, invalidateOnRefresh: true,
        },
        onUpdate() { stage.style.setProperty("--demo-progress", String(track.progress)); },
      });
      timeline.to(track, { progress: 1, duration: 1, ease: "none" });
      entries.slice(1).forEach((entry, index) => {
        const previous = entries[index];
        const at = .14 + index * .205;
        const frame = entry.querySelector("picture");
        const oldFrame = previous.querySelector("picture");
        const clip = entry.querySelector("figcaption");
        const oldCopy = previous.querySelector("figcaption");
        timeline
          .set(entry, { visibility: "visible", zIndex: index + 2 }, at)
          .fromTo(frame, { clipPath: "inset(0% 0% 100%)", y: 25, scale: 1.025 },
            { clipPath: "inset(0% 0% 0%)", y: 0, scale: 1, duration: .116, immediateRender: false }, at)
          .to(oldFrame, { y: -14, scale: .975, duration: .116 }, at)
          .fromTo(clip, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .089, immediateRender: false }, at + .040)
          .to(oldCopy, { autoAlpha: 0, y: -9, duration: .072 }, at)
          .set(previous, { visibility: "hidden" }, at + .129);
      });

      return () => {
        delete stage.dataset.motion;
        stage.style.removeProperty("--demo-progress");
      };
    });

    return () => motion.revert();
  }, []);

  return <div className="bleu-story" ref={route}>
    <style>{projectTransitionRules}</style>
    <ShowcaseBack />
    <section className="bleu-hero" aria-labelledby="bleu-title">
      <div className="bleu-hero__art" aria-hidden="true">
        <img src="/media/home/bleu/expanded.webp" alt="" width={2560} height={1440} fetchPriority="high" />
      </div>
      <div className="bleu-hero__copy">
        <p className="bleu-kicker bleu-mask"><span data-masked>NASA Space Apps Challenge</span></p>
        <h1 className="bleu-mask" id="bleu-title"><span data-masked>BLEU<span className="bleu-period">.</span></span></h1>
        <p className="bleu-hero__subtitle bleu-mask"><span data-masked>{copy("L’intelligence artificielle au service des astronautes.", "Artificial intelligence for astronaut well-being.")[language]}</span></p>
        <div className="bleu-hero__text">
          <p>{copy("Développé en équipe lors du NASA Space Apps Challenge, BLEU est un prototype d’application consacré au suivi de la santé et du bien-être des astronautes pendant les missions spatiales de longue durée.", "Developed as a team during the NASA Space Apps Challenge, BLEU is an application prototype focused on monitoring astronauts’ health and well-being during long-duration space missions.")[language]}</p>
          <p>{copy("En 48 heures, nous avons imaginé et développé une solution associant intelligence artificielle, suivi de la santé et accompagnement interactif.", "In 48 hours, we designed and developed a solution combining artificial intelligence, health monitoring and interactive support.")[language]}</p>
        </div>
      </div>
      <ShowcaseCue target="bleu-challenge" className="bleu-hero__cue" label={copy("Découvrir le projet BLEU", "Explore the BLEU project")} />
    </section>

    <section className="bleu-challenge" id="bleu-challenge" aria-labelledby="bleu-challenge-title" data-bleu-reveal>
      <figure className="bleu-challenge__earth">
        <img src={media + "earthrise.webp"} width={1440} height={1440} loading="lazy" decoding="async" alt={copy("Lever de Terre photographié lors de la mission Apollo 8", "Earthrise photographed on Apollo 8")[language]} />
      </figure>
      <div className="bleu-challenge__copy">
        <h2 className="bleu-mask" id="bleu-challenge-title"><span data-masked>{copy("Loin de la Terre.", "Far from Earth.")[language]}</span></h2>
        <p>{copy("Lors des missions spatiales de longue durée, l’isolement, le stress et les délais de communication avec la Terre rendent l’accompagnement des astronautes plus complexe.", "During long-duration space missions, isolation, stress and communication delays with Earth make astronaut support more challenging.")[language]}</p>
        <p>{copy("Notre objectif était d’imaginer un assistant capable de soutenir leur bien-être et de faciliter le suivi de leur santé tout au long de la mission.", "Our objective was to imagine an assistant capable of supporting astronauts’ well-being and facilitating health monitoring throughout their mission.")[language]}</p>
      </div>
      <p className="bleu-challenge__credit">NASA · Apollo 8</p>
    </section>

    <section className="bleu-film" aria-labelledby="bleu-film-title" data-bleu-reveal>
      <div className="bleu-film__copy">
        <p className="bleu-kicker">{copy("Notre vidéo", "Our film")[language]}</p>
        <h2 className="bleu-mask" id="bleu-film-title"><span data-masked>{copy("48 heures pour donner vie à une idée.", "48 hours to bring an idea to life.")[language]}</span></h2>
      </div>
      <figure className="bleu-film__frame">
        <video controls playsInline preload="none" poster={media + "team-submission-poster.webp"}
          width={1920} height={1080} src={media + "team-submission.mp4"}
          aria-label={copy("Vidéo originale présentée par l’équipe au hackathon, avec sous-titres en anglais", "Original hackathon submission with English subtitles")[language]} />
      </figure>
    </section>

    <section className="bleu-contribution" aria-labelledby="bleu-contribution-title" data-bleu-reveal>
      <figure className="bleu-contribution__figure">
        <img src={media + "assistant.webp"} alt={copy("L’assistant BLEU et ses sous-titres dans le prototype", "The BLEU assistant with subtitles in the prototype")[language]} width={1440} height={810} loading="lazy" decoding="async" />
      </figure>
      <div className="bleu-contribution__copy">
        <h2 className="bleu-mask" id="bleu-contribution-title"><span data-masked>{copy("Ma contribution.", "My contribution.")[language]}</span></h2>
        <p>{copy("Au sein de l’équipe, j’ai participé à la conception de la solution, au développement du prototype et à l’intégration de l’intelligence artificielle.", "As part of the team, I contributed to the design of the solution, prototype development and artificial intelligence integration.")[language]}</p>
        <p>{copy("Je me suis notamment intéressé au choix des modèles de langage et à leur utilisation pour créer un assistant adapté au contexte des missions spatiales.", "I particularly focused on exploring language models and their use in creating an assistant suited to the context of space missions.")[language]}</p>
        <p>{copy("J’ai aussi contribué à l’interface de conversation, aux sous-titres et aux graphiques du tableau de bord.", "I also contributed to the conversation interface, subtitles and dashboard charts.")[language]}</p>
      </div>
    </section>

    <section className="bleu-demo" aria-labelledby="bleu-demo-title" data-bleu-reveal>
      <div className="bleu-demo__intro">
        <h2 className="bleu-mask" id="bleu-demo-title"><span data-masked>{copy("Une interface pensée pour accompagner.", "An interface designed to support.")[language]}</span></h2>
        <p>{copy("Captures du prototype avec des données d’équipage fictives.", "Prototype screenshots with fictional crew data.")[language]}</p>
      </div>
      <div className="bleu-demo__stage">
        <div className="bleu-demo__rail" aria-hidden="true"><span /></div>
        {screens.map(({ desktop, mobile, title, text }) =>
          <figure className="bleu-demo__entry" key={desktop} data-bleu-screen={desktop}>
            <picture>
              <source media="(max-width: 760px)" srcSet={media + mobile + ".webp"} />
              <img src={media + desktop + ".webp"} alt={title[language]} width={1440} height={810} loading="lazy" decoding="async" />
            </picture>
            <figcaption><h3>{title[language]}</h3><p>{text[language]}</p></figcaption>
          </figure>)}
      </div>
      <div className="bleu-demo__closing">
        <details>
          <summary>{copy("Voir la démonstration enregistrée", "Watch the recorded walkthrough")[language]}</summary>
          <video controls playsInline preload="none" poster={media + "dashboard.webp"} width={1440} height={810}
            src={media + "application-walkthrough.mp4"} aria-label={copy("Démonstration enregistrée du prototype", "Recorded walkthrough of the prototype")[language]} />
        </details>
        <a href={repository} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </section>

    <ShowcaseProjects current="bleu" />
  </div>;
}
