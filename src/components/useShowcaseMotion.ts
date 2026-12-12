import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, type RefObject } from "react";

export function useShowcaseMotion(ref: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    if (!ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const select = gsap.utils.selector(ref.current);
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(select("[data-hero-art] img"), { scale: 1.055, opacity: .25 }, { scale: 1, opacity: 1, duration: 1.03 }, 0)
        .fromTo(select("[data-showcase-hero] [data-masked]"), { yPercent: 110 }, { yPercent: 0, duration: .73, stagger: .08 }, .09)
        .fromTo(select("[data-hero-cue]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .43 }, .66);
      gsap.to(select("[data-hero-art]"), {
        yPercent: 8, ease: "none",
        scrollTrigger: { trigger: select("[data-showcase-hero]")[0], start: "top top", end: "bottom top", scrub: true },
      });

      for (const scene of select("[data-reveal-scene]")) {
        const words = scene.querySelectorAll("[data-masked]");
        if (words.length) gsap.from(words, {
          yPercent: 104, ease: "power3.out", duration: .72, stagger: .08,
          scrollTrigger: { trigger: scene, start: "top 83%", once: true },
        });
      }
      for (const photo of select("[data-photo-drift]")) {
        gsap.fromTo(photo, { yPercent: 5, scale: 1.025 }, {
          yPercent: -4, scale: 1.015, ease: "none",
          scrollTrigger: { trigger: photo.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    });
    return () => motion.revert();
  }, [ref]);
}
