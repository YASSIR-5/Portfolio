"use client";

import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { copy, projects, ui, type ProjectSlug } from "@/content/site";
import { useLanguage } from "./SiteShell";
import { ProjectTransition } from "./ProjectTransition";

export function PlaceholderBrowser({ mobile = false, variant = 0 }: { mobile?: boolean; variant?: number }) {
  return <div aria-hidden="true" className={`browser-art variant-${variant} ${mobile ? "mobile" : ""}`}>
    <div className="browser-bar"><i /><i /><i /><b /></div>
    <div className="browser-body">
      <div className="browser-copy"><span /><strong /><strong /><em /><em /><b /></div>
      <div className="browser-visual"><i /><b /><em /></div>
    </div>
    <div className="browser-grid"><b /><b /><b /></div>
  </div>;
}

export default function ExpandingImageAccordion() {
  const { language } = useLanguage();
  const [stored, setStored] = useState<ProjectSlug>("eniac");
  const [hovered, setHovered] = useState<ProjectSlug | null>(null);
  const [focused, setFocused] = useState<ProjectSlug | null>(null);
  const pointer = useRef<HTMLSpanElement>(null);
  const active = focused ?? hovered ?? stored;
  useEffect(() => {
    const last = sessionStorage.getItem("portfolio-active-project");
    if (projects.some(({slug}) => slug === last)) setStored(last as ProjectSlug);
  }, []);

  return <section className="accordion-region" aria-label={ui.projects[language]}>
    <div className="project-accordion" onPointerLeave={() => setHovered(null)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null); }}
      onPointerMove={(event) => {
        if (!pointer.current || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        pointer.current.style.left = `${event.clientX - bounds.left}px`;
        pointer.current.style.top = `${event.clientY - bounds.top}px`;
      }}>
      {projects.map((project) => {
        const name = "nameEn" in project && language === "en" ? project.nameEn : project.name;
        const isActive = project.slug === active;
        return <ProjectTransition key={project.slug} slug={project.slug}
          aria-label={`${ui.explore[language]} · ${name} · ${project.title[language]}`}
          className={`accordion-panel panel-${project.theme}${isActive ? " is-active" : ""}`}
          onFocus={() => setFocused(project.slug)}
          onPointerEnter={() => { setHovered(project.slug); setFocused(null); }}>
          <div className="accordion-image" style={{ viewTransitionName: isActive ? "project-media" : undefined }}>
            {project.image
              ? <img src={project.image} alt={project.alt[language]} loading={project.slug === "eniac" ? "eager" : "lazy"} fetchPriority={project.slug === "eniac" ? "high" : "auto"} />
              : <PlaceholderBrowser />}
          </div>
          <div className="panel-shade" aria-hidden="true" />
          <span className="panel-marker" aria-hidden="true"><Plus size={19} strokeWidth={1.6} /></span>
          <div className="panel-compact" aria-hidden="true"><span>{name}</span><small>{project.title[language]}</small></div>
          <div className="panel-expanded" aria-hidden="true">
            <span className="small-label">{project.tags[language]}</span>
            <strong>{name}</strong>
            <span className="panel-description">{project.title[language]}</span>
            {project.slug === "erasmus" && <span className="small-label image-label">{ui.placeholder[language]}</span>}
            <span className="panel-open">{ui.explore[language]}</span>
          </div>
        </ProjectTransition>;
      })}
      <span className="pointer-aura" ref={pointer} aria-hidden="true" />
    </div>
    <div className="accordion-note small-label">
      <span>{copy("Projets sélectionnés", "Selected work")[language]}</span>
    </div>
  </section>;
}
