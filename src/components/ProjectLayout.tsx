"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { copy, projects, type ProjectSlug, type Text } from "@/content/site";
import { ProjectTransition } from "./ProjectTransition";
import { useLanguage } from "./SiteShell";

export function ProjectHero({ slug, label, title, lead, image, alt, children }: {
  slug: ProjectSlug; label: Text; title: Text; lead: Text; image?: string; alt?: Text; children?: ReactNode;
}) {
  const { language } = useLanguage();
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    if (slug !== "bleu" && slug !== "erasmus") return;
    const element = hero.current;
    const picture = element?.querySelector(".project-hero-image > img");
    if (!element || !picture || !matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)").matches) return;
    let active = true;
    let dispose: (() => void) | undefined;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (!active) return;
      gsap.registerPlugin(ScrollTrigger);
      const animation = gsap.context(() => {
        gsap.fromTo(picture, { scale: 1.12 }, {
          scale: 1.21,
          yPercent: 9,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      }, element);
      dispose = () => animation.revert();
    }).catch(() => {});
    return () => { active = false; dispose?.(); };
  }, [slug]);
  return <section ref={hero} className={`project-hero project-hero-${slug}`}>
    <div className="project-hero-image" style={{ viewTransitionName: "project-media" }}>
      {image && <img src={image} alt={alt?.[language] ?? ""} fetchPriority="high" />}
      {children}
    </div>
    <div className="frame project-hero-content">
      <p className="small-label"><span className="short-rule" />{label[language]}</p>
      <h1>{title[language]}</h1>
      <p className="project-deck">{lead[language]}</p>
    </div>
  </section>;
}

export function ScrollScene({ id, label, title, description, children, className = "" }: {
  id?: string; label?: Text; title?: Text; description?: Text; children?: ReactNode; className?: string;
}) {
  const { language } = useLanguage();
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!section.current || !("IntersectionObserver" in window)) return;
    const element = section.current;
    const observer = new IntersectionObserver(([event]) => {
      if (event.isIntersecting) {
        element.classList.add("entered");
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={section} id={id} className={`scroll-scene frame ${className}`}>
    {(title || label) && <header className="scene-heading">
      <div>
        {label && <p className="small-label"><span className="short-rule" />{label[language]}</p>}
        {title && <h2>{title[language]}</h2>}
      </div>
      {description && <p>{description[language]}</p>}
    </header>}
    {children}
  </section>;
}

export function NextProject({ current }: { current: ProjectSlug }) {
  const { language } = useLanguage();
  const project = projects[(projects.findIndex((entry) => entry.slug === current) + 1) % projects.length];
  const name = "nameEn" in project && language === "en" ? project.nameEn : project.name;
  return <div className="next-project frame">
    <ProjectTransition slug={project.slug}>
      <span className="small-label">{copy("Projet suivant", "Next project")[language]}</span>
      <strong>{name}</strong>
      <span>{project.title[language]}</span>
    </ProjectTransition>
  </div>;
}
