"use client";

import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { homeDesktop } from "@/content/home";
import { homeCurves } from "./HomeCurve";

function morphCurve(timeline: gsap.core.Timeline, section: HTMLElement, start: number, duration: number) {
  const { rising, resting } = homeCurves;
  timeline
    .fromTo(section.querySelector("[data-curve-edge]"), { attr: { d: rising.edge } }, { attr: { d: resting.edge }, duration }, start)
    .fromTo(section.querySelector("[data-curve-mask]"), { attr: { d: rising.clip } }, { attr: { d: resting.clip }, duration }, start);
}

export default function HomeScroll() {
  useLayoutEffect(() => {
    const hero = document.querySelector<HTMLElement>(".home-hero");
    const projects = document.getElementById("projects");
    const contact = document.getElementById("contact");
    if (!hero || !projects || !contact) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    const heroPart = gsap.utils.selector(hero);
    const projectPart = gsap.utils.selector(projects);
    const contactPart = gsap.utils.selector(contact);

    motion.add({
      desktop: homeDesktop,
      animate: "(prefers-reduced-motion: no-preference)",
    }, ({ conditions }) => {
      if (!conditions?.animate) return;
      const wide = conditions.desktop;
      const entry = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: wide ? {
          trigger: hero,
          start: "top top",
          end: () => `+=${hero.offsetHeight}`,
          pin: true,
          pinSpacing: false,
          scrub: true,
          invalidateOnRefresh: true,
        } : {
          trigger: projects,
          start: "top bottom",
          end: "top 28%",
          scrub: true,
        },
      });

      if (wide) {
        entry
          .to(heroPart(".home-hero__plate-drift"), { yPercent: -3.4, scale: 1.055, duration: 1 }, 0)
          .to(heroPart(".home-hero__portrait-drift"), { y: () => -hero.offsetHeight * .102, duration: 1 }, 0)
          .to(heroPart(".home-hero__copy"), { y: () => -hero.offsetHeight * .175, duration: 1 }, 0)
          .to(heroPart(".home-hero__circuit"), { y: () => -hero.offsetHeight * .08, duration: 1 }, 0)
          .to(heroPart(".home-hero__foreground"), { yPercent: -9.5, opacity: 0, duration: .14 }, .035)
          .to(heroPart(".home-hero__cue-wrap"), { opacity: 0, y: -21, duration: .26 }, 0)
          .to(hero, { opacity: 0, duration: .18, ease: "sine.inOut" }, .82)
          .fromTo(projectPart(".home-curve"), { opacity: 0 }, { opacity: 1, duration: .13 }, .025)
          .fromTo(projectPart(".home-projects__unfold"), {
            clipPath: "inset(5% 0% 100% 0%)", y: 29,
          }, {
            clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: .28, stagger: .033, ease: "power2.out",
          }, .575);
      }

      entry.fromTo(projectPart("[data-scene-heading]"), { yPercent: 110 }, {
        yPercent: 0, duration: wide ? .30 : .50, ease: "power2.out",
      }, wide ? .41 : .30);
      morphCurve(entry, projects, 0, wide ? .90 : 1);

      const exit = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: contact, start: "top bottom", end: "top 5%", scrub: true, invalidateOnRefresh: true },
      });
      morphCurve(exit, contact, 0, 1);
      exit
        .fromTo(contactPart(".home-contact__image"), { yPercent: wide ? -6 : -2 }, { yPercent: 0, duration: 1 }, 0)
        .fromTo(contactPart("[data-scene-heading]"), { yPercent: 113 }, { yPercent: 0, duration: .39, ease: "power2.out" }, .40)
        .fromTo(contactPart(".home-contact__greeting, .home-contact__details"),
          { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .31, stagger: .08, ease: "power2.out" }, .59);
    });

    return () => motion.revert();
  }, []);

  return null;
}
