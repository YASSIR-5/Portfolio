"use client";

import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { attachCurtain } from "./HomeCurve";
import { projectHomePosition } from "./project-return";

const clamp = (value: number, max: number) => Math.min(Math.max(0, value), max);

function sceneAt(stage: HTMLElement, name: string) {
  const layer = stage.querySelector<HTMLElement>(`[data-home-scene="${name}"]`);
  if (!layer) return;
  return {
    layer,
    elements: gsap.utils.selector(layer),
    draw(visible: boolean, scroll: number, arrival = 0, clipped = false, opacity = 1) {
      layer.toggleAttribute("data-visible", visible);
      layer.toggleAttribute("data-clipped", clipped);
      layer.toggleAttribute("inert", !visible);
      layer.style.translate = scroll ? `0 ${-scroll}px` : "";
      layer.style.opacity = opacity === 1 ? "" : String(opacity);
      layer.style.setProperty("--scene-arrival", `${arrival}px`);
    },
    reset() {
      layer.removeAttribute("data-visible");
      layer.removeAttribute("data-clipped");
      layer.removeAttribute("inert");
      layer.style.removeProperty("translate");
      layer.style.removeProperty("opacity");
      layer.style.removeProperty("--scene-arrival");
    },
  };
}

export default function HomeScroll() {
  useLayoutEffect(() => {
    const stage = document.querySelector<HTMLElement>(".home-stage");
    if (!stage) return;
    const hero = sceneAt(stage, "hero");
    const projects = sceneAt(stage, "projects");
    const contact = sceneAt(stage, "contact");
    const arc = stage.querySelector<HTMLElement>(".home-hero__arc");
    if (!hero || !projects || !contact || !arc) return;
    const curtain = attachCurtain(stage, arc);
    if (!curtain) return;

    gsap.registerPlugin(ScrollTrigger);
    let restoration = 0;
    function restoreProjectPosition() {
      const saved = projectHomePosition();
      if (!saved) return;
      cancelAnimationFrame(restoration);
      restoration = requestAnimationFrame(() => {
        window.scrollTo({ top: saved.scroll, behavior: "instant" });
        ScrollTrigger.update();
      });
    }
    window.addEventListener("pageshow", restoreProjectPosition);
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      stage.setAttribute("data-motion", "");
      let height = 1;
      let heroTravel = 0;
      let projectsTravel = 0;
      let contactTravel = 0;
      const frame = { position: 0 };
      const eased = { ease: "none", duration: 1 };
      const heroParallax = gsap.timeline({ paused: true, defaults: eased })
        .fromTo(hero.elements(".home-hero__plate-drift"), { y: 0, scale: 1 }, { y: () => -.065 * height, scale: 1.075 }, 0)
        .fromTo(hero.elements(".home-hero__portrait-drift, .home-hero__copy"),
          { y: 0, opacity: 1 }, { y: () => -.27 * height, opacity: .14 }, 0)
        .fromTo(hero.elements(".home-hero__circuit"), { y: 0 }, { y: () => -.09 * height }, 0)
        .fromTo(hero.elements(".home-hero__nav"),
          { y: 0, opacity: 1 }, { y: () => -.09 * height, opacity: .52 }, 0)
        .fromTo(hero.elements(".home-hero__cue-wrap"), { opacity: 1, y: 0 }, { opacity: 0, y: -16, duration: .19 }, 0);
      const projectArrival = gsap.timeline({ paused: true, defaults: eased })
        .fromTo(projects.elements(".home-scene-heading > span"), { opacity: .32 }, { opacity: 1, duration: .42 }, .1);
      const projectParallax = gsap.timeline({ paused: true, defaults: eased })
        .fromTo(projects.elements(".home-projects__backdrop"), { y: 0, scale: 1 }, { y: () => -.043 * height, scale: 1.075 }, 0)
        .fromTo(projects.elements(".home-projects__title, .home-projects__track"), { y: 0, opacity: 1 }, { y: () => -.23 * height, opacity: .14 }, 0)
        .fromTo(contact.elements(".home-contact__image"), { yPercent: -6 }, { yPercent: 0 }, 0)
        .fromTo(contact.elements(".home-scene-heading > span"), { opacity: .32 }, { opacity: 1, duration: .42 }, .1);
      const animation = gsap.timeline({ defaults: eased, onUpdate: () => draw() })
        .to(frame, { position: 1 });
      const projectsStart = () => heroTravel + height;
      const contactReveal = () => projectsStart() + projectsTravel;
      const contactStart = () => contactReveal() + height;
      const range = () => contactStart() + contactTravel;

      function measure() {
        height = stage!.clientHeight;
        heroTravel = Math.max(0, hero!.layer.offsetHeight - height);
        projectsTravel = Math.max(0, projects!.layer.offsetHeight - height);
        contactTravel = Math.max(0, contact!.layer.offsetHeight - height);
        curtain!.measure();
        heroParallax.invalidate();
        projectParallax.invalidate();
        projectArrival.invalidate();
      }

      function draw(position = frame.position) {
        const distance = Math.round(position * range() * 100) / 100;
        const entry = clamp((distance - heroTravel) / height, 1);
        const closing = clamp((distance - contactReveal()) / height, 1);
        const enterProjects = entry > 0 && entry < 1;
        const enterContact = closing > 0 && closing < 1;
        stage!.toggleAttribute("data-revealing", enterProjects || enterContact);
        stage!.toggleAttribute("data-hero-revealing", enterProjects);
        hero!.draw(entry < 1, clamp(distance, heroTravel));
        projects!.draw(entry > 0 && closing < 1, clamp(distance - projectsStart(), projectsTravel),
          (1 - entry) * height, enterProjects, Math.min(entry / .075, 1));
        contact!.draw(closing > 0, clamp(distance - contactStart(), contactTravel),
          (1 - closing) * height, enterContact);
        if (enterProjects || enterContact) curtain!.draw(enterContact ? closing : entry, !enterContact);
        heroParallax.progress(entry);
        projectArrival.time(entry);
        projectParallax.progress(closing);
      }

      measure();
      draw(0);
      const trigger = ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        end: () => `+=${range()}`,
        pin: true,
        scrub: true,
        animation,
        onRefreshInit: measure,
        onRefresh(self) { draw(self.progress); },
      });

      function seek(hash: string, behavior: ScrollBehavior) {
        const target = hash === "#projects" ? projectsStart() : hash === "#contact" ? contactStart() : 0;
        window.scrollTo({ top: trigger.start + target, behavior });
      }
      function onHashLink(event: MouseEvent) {
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const hash = (event.target as Element).closest("a")?.getAttribute("href");
        if (hash !== "#projects" && hash !== "#contact" && hash !== "#main") return;
        event.preventDefault();
        if (location.hash !== hash) history.pushState(history.state, "", hash);
        seek(hash, "smooth");
      }
      const followHash = () => seek(location.hash, "instant");
      stage.addEventListener("click", onHashLink);
      window.addEventListener("hashchange", followHash);
      if (!projectHomePosition() && location.hash) followHash();
      return () => {
        stage.removeEventListener("click", onHashLink);
        window.removeEventListener("hashchange", followHash);
        stage.removeAttribute("data-motion");
        stage.removeAttribute("data-revealing");
        stage.removeAttribute("data-hero-revealing");
        hero.reset();
        projects.reset();
        contact.reset();
      };
    });

    restoreProjectPosition();
    return () => {
      window.removeEventListener("pageshow", restoreProjectPosition);
      cancelAnimationFrame(restoration);
      motion.revert();
    };
  }, []);

  return null;
}
