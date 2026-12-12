"use client";

import { ArrowDown, ArrowLeft } from "lucide-react";
import { homeMedia, homeProjects } from "@/content/home";
import { copy, type ProjectSlug, type Text } from "@/content/site";
import { cameFromHome } from "./project-return";
import { useLanguage } from "./SiteShell";
import "./project-showcase-nav.css";

export function ShowcaseBack() {
  const { language } = useLanguage();
  return <a className="showcase-back" href="/" aria-label={copy("Retour à l’accueil", "Back to homepage")[language]} onClick={(event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !cameFromHome()) return;
    event.preventDefault();
    history.back();
  }}><ArrowLeft size={23} strokeWidth={1.55} aria-hidden="true" /></a>;
}

export function ShowcaseCue({ target, label, className }: { target: string; label: Text; className: string }) {
  const { language } = useLanguage();
  return <a className={className} href={`#${target}`} aria-label={label[language]} onClick={(event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const section = document.getElementById(target);
    if (!section) return;
    event.preventDefault();
    section.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }}><ArrowDown size={20} strokeWidth={1.5} aria-hidden="true" /></a>;
}

export function ShowcaseProjects({ current }: { current: ProjectSlug }) {
  const { language } = useLanguage();
  return <nav className="showcase-other" aria-label={copy("Autres projets", "Other projects")[language]}>
    <h2>{copy("Explorer les autres projets.", "Explore other projects.")[language]}</h2>
    <div className="showcase-other__rail">{homeProjects.filter(({ slug }) => slug !== current).map(({ slug, cover, name, focal }) =>
      <a key={slug} href={`/${slug}/`}>
        <img alt="" width={2560} height={1440} loading="lazy" src={`${homeMedia}/${cover}/expanded.webp`} style={{ objectPosition: focal[1] }} />
        <span>{name[language]}</span>
      </a>)}</div>
  </nav>;
}
