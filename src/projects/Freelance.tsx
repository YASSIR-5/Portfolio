"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { gsap } from "gsap";
import { ShowcaseBack, ShowcaseProjects } from "@/components/ProjectShowcaseNav";
import { useLanguage } from "@/components/SiteShell";
import { websiteProjects } from "@/content/freelance";
import { copy } from "@/content/site";
import "./freelance.css";

type Drag = {
  id: number;
  startX: number;
  startY: number;
  lastX: number;
  lastTime: number;
  origin: number;
  velocity: number;
  dragging: boolean;
};

const reducedMotion = "(prefers-reduced-motion: reduce)";
const maxIndex = websiteProjects.length - 1;
const clamp = (value: number) => Math.min(Math.max(value, 0), maxIndex);

export default function Freelance() {
  const { language } = useLanguage();
  const [selected, setSelected] = useState(0);
  const scene = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const position = useRef({ value: 0 });
  const drag = useRef<Drag | null>(null);
  const ignoreClick = useRef(false);
  const wheelTimer = useRef(0);

  function draw() {
    viewport.current?.style.setProperty("--site-position", String(position.current.value));
  }

  function settle(index: number) {
    const next = clamp(index);
    setSelected(next);
    gsap.killTweensOf(position.current);
    if (matchMedia(reducedMotion).matches) {
      position.current.value = next;
      draw();
      return;
    }
    gsap.to(position.current, { value: next, duration: .74, ease: "power3.out", onUpdate: draw });
  }

  function width(element: HTMLDivElement) {
    const track = element.querySelector<HTMLElement>(".web-carousel__track");
    const slide = track?.firstElementChild;
    if (!track || !slide) return element.clientWidth;
    return slide.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
  }

  useLayoutEffect(() => {
    const element = viewport.current;
    const hero = scene.current;
    if (!element || !hero) return;
    const interaction = position.current;
    function wheel(event: WheelEvent) {
      const row = viewport.current;
      if (!row || event.ctrlKey || drag.current || Math.abs(event.deltaX) <= Math.abs(event.deltaY) || !event.deltaX) return;
      event.preventDefault();
      gsap.killTweensOf(interaction);
      const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? row.clientWidth : 1;
      interaction.value = clamp(interaction.value + event.deltaX * unit / width(row));
      draw();
      clearTimeout(wheelTimer.current);
      wheelTimer.current = window.setTimeout(() => settle(Math.round(interaction.value)), 135);
    }
    element.addEventListener("wheel", wheel, { passive: false });
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(hero.querySelectorAll("[data-web-title]"), { yPercent: 105 }, { yPercent: 0, duration: .71, stagger: .08 })
        .fromTo(element, { clipPath: "inset(5% 0% 12%)", opacity: .56, y: 22 },
          { clipPath: "inset(0% 0% 0%)", opacity: 1, y: 0, duration: .88 }, .12);
    });
    return () => {
      media.revert();
      element.removeEventListener("wheel", wheel);
      clearTimeout(wheelTimer.current);
      gsap.killTweensOf(interaction);
    };
  }, []);

  function begin(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    ignoreClick.current = false;
    clearTimeout(wheelTimer.current);
    drag.current = {
      id: event.pointerId, startX: event.clientX, startY: event.clientY,
      lastX: event.clientX, lastTime: event.timeStamp, origin: position.current.value, velocity: 0, dragging: false,
    };
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const movement = drag.current;
    if (!movement || movement.id !== event.pointerId) return;
    const dx = event.clientX - movement.startX;
    const dy = event.clientY - movement.startY;
    if (!movement.dragging) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
      if (Math.abs(dx) <= Math.abs(dy)) {
        drag.current = null;
        return;
      }
      movement.dragging = true;
      movement.origin = position.current.value;
      gsap.killTweensOf(position.current);
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "";
    }
    const slideWidth = width(event.currentTarget);
    const raw = movement.origin - dx / slideWidth;
    const bounded = clamp(raw);
    position.current.value = bounded + (raw - bounded) * .22;
    const elapsed = Math.max(12, event.timeStamp - movement.lastTime);
    movement.velocity = movement.velocity * .35 + ((movement.lastX - event.clientX) / (elapsed * slideWidth)) * .65;
    movement.lastX = event.clientX;
    movement.lastTime = event.timeStamp;
    draw();
  }

  function release(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const movement = drag.current;
    if (!movement || movement.id !== event.pointerId) return;
    drag.current = null;
    if (!movement.dragging) return;
    delete event.currentTarget.dataset.dragging;
    ignoreClick.current = true;
    const momentum = !cancelled && event.timeStamp - movement.lastTime < 130 ? movement.velocity * 160 : 0;
    settle(Math.round(clamp(position.current.value + momentum)));
  }

  return <div className="web-story">
    <ShowcaseBack />
    <section className="web-exhibit" ref={scene} aria-labelledby="web-title">
      <div className="web-exhibit__intro">
        <h1 id="web-title"><span data-web-title>{copy("Développement web.", "Web development.")[language]}</span></h1>
        <p><span data-web-title>{copy("Deux sites web réalisés pour des agences touristiques à Marrakech.", "Two websites developed for tourism agencies in Marrakech.")[language]}</span></p>
      </div>
      <div className="web-carousel" ref={viewport} tabIndex={0} role="region" aria-label={copy("Galerie de sites web", "Website carousel")[language]}
        onPointerDown={begin} onPointerMove={move} onPointerUp={release}
        onPointerCancel={event => release(event, true)}
        onPointerLeave={event => { if (!drag.current?.dragging) release(event, true); }}
        onLostPointerCapture={event => {
          if (event.target === event.currentTarget) release(event, true);
        }}
        onClickCapture={event => {
          if (!ignoreClick.current || event.detail === 0) return;
          ignoreClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
        onKeyDown={event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          settle(selected + (event.key === "ArrowRight" ? 1 : -1));
        }}>
        <div className="web-carousel__track">
          {websiteProjects.map(({ id, name, url }, index) =>
            <article className="web-slide" key={id} data-selected={selected === index}>
              <a className="web-slide__content" href={url} target="_blank" rel="noreferrer" draggable={false}
                tabIndex={selected === index ? 0 : -1}
                aria-label={copy(`Ouvrir ${name} (nouvel onglet)`, `Open ${name} (new tab)`)[language]}
                onClick={event => {
                  if (index === selected || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  settle(index);
                }}>
                <figure>
                  <img src={`/media/web-development/${id}.webp`} width={2100} height={1298} alt="" draggable={false}
                    fetchPriority={index === 0 ? "high" : "auto"} decoding="async" />
                </figure>
                <h2>{name} <ArrowUpRight size={20} aria-hidden="true" /></h2>
              </a>
            </article>)}
        </div>
      </div>
      <div className="web-carousel__controls">
        <button type="button" disabled={selected === 0} onClick={() => settle(selected - 1)} aria-label={copy("Site précédent", "Previous website")[language]}><ArrowLeft size={21} aria-hidden="true" /></button>
        <span aria-live="polite">{String(selected + 1).padStart(2, "0")} / {String(websiteProjects.length).padStart(2, "0")}</span>
        <button type="button" disabled={selected === maxIndex} onClick={() => settle(selected + 1)} aria-label={copy("Site suivant", "Next website")[language]}><ArrowRight size={21} aria-hidden="true" /></button>
      </div>
    </section>
    <ShowcaseProjects current="web-development" />
  </div>;
}
