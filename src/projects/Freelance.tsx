"use client";

import { useRef, useState } from "react";
import { copy, ui } from "@/content/site";
import { websiteProjects } from "@/content/freelance";
import { useLanguage } from "@/components/SiteShell";
import { NextProject, ProjectHero, ScrollScene } from "@/components/ProjectLayout";
import { PlaceholderBrowser } from "@/components/ExpandingImageAccordion";

function HorizontalProjectGallery() {
  const { language } = useLanguage();
  const gallery = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(false);
  const [current, setCurrent] = useState(0);
  const move = (offset: number) => {
    const target = Math.min(websiteProjects.length - 1, Math.max(0, current + offset));
    const element = gallery.current;
    const slide = element?.children[target] as HTMLDivElement | undefined;
    if (!element || !slide) return;
    const distance = slide.getBoundingClientRect().left - element.getBoundingClientRect().left;
    element.scrollTo({ left: element.scrollLeft + distance, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    setCurrent(target);
  };
  return <div className="work-gallery">
    <div className="gallery-controls">
      <div className="chip-row">
        <button className="chip" aria-pressed={!mobile} onClick={() => setMobile(false)}>{copy("Bureau", "Desktop")[language]}</button>
        <button className="chip" aria-pressed={mobile} onClick={() => setMobile(true)}>Mobile</button>
      </div>
      <div className="chip-row">
        <button className="chip" disabled={current === 0} onClick={() => move(-1)}>{ui.previous[language]}</button>
        <button className="chip" disabled={current === websiteProjects.length - 1} onClick={() => move(1)}>{ui.next[language]}</button>
      </div>
    </div>
    <div ref={gallery} className="horizontal-gallery" tabIndex={0} aria-label={copy("Galerie de projets web", "Web projects gallery")[language]}
      onScroll={(event) => {
        const row = event.currentTarget;
        const children = [...row.children] as HTMLElement[];
        const left = row.getBoundingClientRect().left;
        const distances = children.map((item) => Math.abs(item.getBoundingClientRect().left - left));
        setCurrent(distances.indexOf(Math.min(...distances)));
      }}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      {websiteProjects.map((item) => {
        const image = mobile ? item.mobile : item.desktop;
        return <article className={`work-entry work-variant-${item.variant}`} key={item.id}>
          <div className={`work-preview ${mobile ? "work-mobile" : ""}`}>
            {image ? <img src={image} alt={item.title[language]} loading="lazy" /> : <PlaceholderBrowser variant={item.variant} mobile={mobile} />}
          </div>
          <div className="work-description">
            {item.placeholder && <p className="small-label">{copy("Contenu provisoire", "Placeholder content")[language]}</p>}
            <h3>{item.title[language]}</h3>
            <p>{item.description[language]}</p>
            {item.stack && <p>{item.stack.join(" · ")}</p>}
            {item.contribution && <p>{item.contribution[language]}</p>}
            {item.url && <a className="chip" target="_blank" rel="noreferrer" href={item.url}>{copy("Visiter le site", "Visit website")[language]}</a>}
          </div>
        </article>;
      })}
    </div>
  </div>;
}

export default function Freelance() {
  return <>
    <ProjectHero slug="web-development" label={copy("Projets freelance", "Freelance projects")} title={copy("Développement web", "Web development")}
      lead={copy("Galerie des projets web. Les maquettes sont provisoires, en attendant les visuels des sites clients.", "A web project gallery. The layouts are placeholders pending original client-site imagery.")}>
      <PlaceholderBrowser variant={1} />
    </ProjectHero>
    <ScrollScene title={copy("Sites et interfaces", "Sites and interfaces")} description={copy("Parcourez les maquettes, puis comparez leur mise en page sur ordinateur et sur mobile.", "Browse the layouts, then compare their desktop and mobile previews.")}>
      <HorizontalProjectGallery />
    </ScrollScene>
    <NextProject current="web-development" />
  </>;
}
