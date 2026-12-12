"use client";

import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { homeDesktop } from "@/content/home";
import { attachCurtain } from "./HomeCurve";

function pinAndReveal(
  outgoing: HTMLElement,
  anchor: HTMLElement,
  incoming: HTMLElement,
  animate: (timeline: gsap.core.Timeline, travel: () => number) => void,
  originalArc?: HTMLElement,
) {
  const curtain = attachCurtain(incoming, originalArc);
  if (!curtain) return;

  const frame = { progress: 0 };
  let distance = document.documentElement.clientHeight;
  const timeline = gsap.timeline({
    defaults: { ease: "none", duration: 1 },
    onUpdate: () => curtain.draw(frame.progress, distance),
  });
  timeline.to(frame, { progress: 1 }, 0);
  animate(timeline, () => document.documentElement.clientHeight);

  // The unpinned anchor travels by exactly one viewport. The new scene's
  // background and content travel with it while the curtain flattens.
  ScrollTrigger.create({
    trigger: anchor,
    start: "clamp(top bottom)",
    end: "top top",
    animation: timeline,
    pin: outgoing,
    pinSpacing: false,
    scrub: true,
    invalidateOnRefresh: true,
    onRefresh(trigger) {
      distance = trigger.end - trigger.start;
      curtain.measure(distance);
      curtain.draw(trigger.progress, distance);
    },
  });

  return () => curtain.reset();
}

export default function HomeScroll() {
  useLayoutEffect(() => {
    const hero = document.querySelector<HTMLElement>(".home-hero");
    const originalArc = hero?.querySelector<HTMLElement>(".home-hero__arc");
    const projectsAnchor = document.getElementById("projects");
    const contactAnchor = document.getElementById("contact");
    const projects = projectsAnchor?.querySelector<HTMLElement>("section");
    const contact = contactAnchor?.querySelector<HTMLElement>("section");
    const page = hero?.closest(".home-page");
    if (!page || !hero || !originalArc || !projectsAnchor || !projects || !contactAnchor || !contact) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    const heroPart = gsap.utils.selector(hero);
    const projectPart = gsap.utils.selector(projects);
    const contactPart = gsap.utils.selector(contact);

    motion.add({ desktop: homeDesktop, animate: "(prefers-reduced-motion: no-preference)" }, ({ conditions }) => {
      if (!conditions?.animate) return;
      const cleanEntry = pinAndReveal(hero, projectsAnchor, projects, (timeline, travel) => {
        timeline
          .to(heroPart(".home-hero__plate-drift"), { y: () => -.065 * travel(), scale: 1.075 }, 0)
          .to(heroPart(".home-hero__portrait-drift"), { y: () => -.27 * travel(), opacity: .14 }, 0)
          .to(heroPart(".home-hero__copy"), { y: () => -.27 * travel(), opacity: .14 }, 0)
          .to(heroPart(".home-hero__circuit, .home-hero__nav"), { y: () => -.09 * travel(), opacity: .52 }, 0)
          .to(heroPart(".home-hero__cue-wrap"), { opacity: 0, y: -16, duration: .19 }, 0)
          .fromTo(projectPart(".home-scene-heading > span"), { opacity: .32 }, { opacity: 1, duration: .42 }, .1);
        if (conditions.desktop) {
          timeline.fromTo(projectPart(".home-projects__unfold"), { y: (index: number) => index * .006 * travel() },
            { y: 0, duration: .63 }, .37);
        }
      }, originalArc);

      const cleanContact = pinAndReveal(projects, contactAnchor, contact, (timeline, travel) => {
        timeline
          .to(projectPart(".home-projects__backdrop"), { y: () => -.065 * travel(), scale: 1.075 }, 0)
          .to(projectPart(".home-projects__title, .home-projects__track"), { y: () => -.27 * travel(), opacity: .14 }, 0)
          .fromTo(contactPart(".home-contact__image"), { yPercent: -6 }, { yPercent: 0 }, 0)
          .fromTo(contactPart(".home-scene-heading > span"), { opacity: .32 }, { opacity: 1, duration: .42 }, .1);
      });

      page.setAttribute("data-curtains", "");
      ScrollTrigger.refresh();
      return () => {
        page.removeAttribute("data-curtains");
        cleanEntry?.();
        cleanContact?.();
      };
    });

    return () => motion.revert();
  }, []);

  return null;
}
