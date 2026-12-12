"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { homeDesktop, homeMedia, homeProjects } from "@/content/home";
import { copy, ui, type ProjectSlug } from "@/content/site";
import { ProjectTransition } from "./ProjectTransition";
import { projectHomePosition } from "./project-return";
import { useLanguage } from "./SiteShell";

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

const defaultProject: ProjectSlug = "eniac";
const isDesktop = () => window.matchMedia(homeDesktop).matches;
const reducedQuery = "(prefers-reduced-motion: reduce)";

function renderSelection(region: HTMLElement, slug: ProjectSlug, desktop: boolean, timeline?: gsap.core.Timeline) {
  function change(target: HTMLElement | null, property: string, value: number, duration: number, ease: string, start = 0) {
    if (!target) return;
    if (!timeline) {
      gsap.set(target, { [property]: value });
    } else if (Number(gsap.getProperty(target, property)) !== value) {
      timeline.to(target, { [property]: value, duration, ease }, start);
    }
  }

  for (const panel of region.querySelectorAll<HTMLElement>("[data-home-panel]")) {
    const expanded = panel.dataset.homePanel === slug;
    const value = Number(expanded);
    change(panel, desktop ? "flexGrow" : "--panel-size", desktop ? 14 + 30 * value : value, .85, "power3.inOut");
    // Keep visual styles local to their layers so most of the panel's subtree
    // does not inherit new custom properties every frame.
    change(panel.querySelector(".home-panel__art"), "--composition", value, .69, "power2.inOut", .07);
    change(panel.querySelector(".home-panel__compact span"), "--compact-visible", 1 - value, .29, "power2.out", expanded ? 0 : .29);
    change(panel.querySelector(".home-panel__title span"), "--title-visible", value, expanded ? .40 : .23, "power3.out", expanded ? .32 : 0);
    change(panel.querySelector(".home-panel__copy"), "--copy-visible", value, expanded ? .39 : .19, "power2.out", expanded ? .46 : 0);
    if (!desktop) {
      change(panel.querySelector(".home-panel__route"), "--copy-visible", value, expanded ? .39 : .19, "power2.out", expanded ? .46 : 0);
    }
  }
}

export default function ExpandingImageAccordion() {
  const { language } = useLanguage();
  const [active, setActive] = useState<ProjectSlug>(defaultProject);
  const [imagesReady, setImagesReady] = useState(false);
  const current = useRef<ProjectSlug>(defaultProject);
  const queued = useRef<ProjectSlug>(defaultProject);
  const track = useRef<HTMLDivElement>(null);
  const motion = useRef<gsap.core.Timeline | null>(null);
  const tap = useRef(false);
  const pointer = useRef<{ x: number; y: number } | null>(null);

  useLayoutEffect(() => {
    const region = track.current;
    if (!region) return;
    const preference = window.matchMedia(reducedQuery);
    const desktop = window.matchMedia(homeDesktop);
    const restored = projectHomePosition()?.project;
    if (restored) {
      current.current = restored;
      queued.current = restored;
      setActive(restored);
    }
    let disposed = false;
    void Promise.allSettled([...region.querySelectorAll("img")].map(image => image.decode())).then(() => {
      if (disposed) return;
      setImagesReady(true);
      setActive(queued.current);
    });
    const context = gsap.context(() => {
      renderSelection(region, current.current, desktop.matches);
    }, region);
    const syncPreference = () => {
      motion.current?.kill();
      context.add(() => renderSelection(region, current.current, desktop.matches));
      ScrollTrigger.refresh();
    };
    preference.addEventListener("change", syncPreference);
    desktop.addEventListener("change", syncPreference);
    return () => {
      disposed = true;
      preference.removeEventListener("change", syncPreference);
      desktop.removeEventListener("change", syncPreference);
      motion.current?.kill();
      context.revert();
    };
  }, []);

  useLayoutEffect(() => {
    const region = track.current;
    if (active === current.current || !region) return;
    current.current = active;
    motion.current?.kill();
    const reduce = window.matchMedia(reducedQuery).matches;
    const mobile = !isDesktop();
    const selectedByTap = tap.current;
    tap.current = false;

    function afterExpansion() {
      if (!mobile) return;
      ScrollTrigger.refresh();
      if (selectedByTap) {
        const bounds = region?.querySelector(`[data-home-panel="${active}"]`)?.getBoundingClientRect();
        if (!bounds) return;
        const delta = bounds.top < 0 ? bounds.top : Math.max(0, bounds.bottom - document.documentElement.clientHeight);
        window.scrollBy({ top: delta, behavior: reduce ? "instant" : "smooth" });
      }
    }

    if (reduce) {
      renderSelection(region, active, !mobile);
      afterExpansion();
      return;
    }

    const timeline = gsap.timeline({ onComplete: afterExpansion });
    renderSelection(region, active, !mobile, timeline);
    motion.current = timeline;
  }, [active]);

  function select(slug: ProjectSlug) {
    queued.current = slug;
    if (imagesReady) setActive(slug);
  }

  return <section className="home-projects" aria-labelledby="home-projects-title">
    <div className="home-projects__backdrop" aria-hidden="true" />
    <div data-scene-content>
      <h2 className="home-scene-heading home-projects__title" id="home-projects-title">
        <span>{copy("Projets & expériences", "Projects & experiences")[language]}<span>.</span></span>
      </h2>
      <div className="home-projects__track" ref={track} aria-busy={!imagesReady}
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const { clientX: x, clientY: y } = event;
          if (pointer.current?.x === x && pointer.current.y === y) return;
          pointer.current = { x, y };
          const panel = (event.target as Element).closest<HTMLElement>("[data-home-panel]");
          if (panel) select(panel.dataset.homePanel as ProjectSlug);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") {
            pointer.current = null;
            select(defaultProject);
          }
        }}
        onBlur={(event) => {
          if (isDesktop() && !event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) {
            select(defaultProject);
          }
        }}>
        {homeProjects.map(({ slug, cover, name, subtitle, description, keywords, focal }) => {
          const expanded = active === slug;
          const collapsedImage = `${homeMedia}/${cover}/collapsed.webp`;
          const expandedImage = `${homeMedia}/${cover}/expanded.webp`;
          const articleName = name[language];
          const details = `home-panel-${slug}`;
          const style = {
            "--narrow-focus": focal[0],
            "--narrow-y": focal[0].split(" ")[1],
            "--wide-focus": focal[1],
            "--narrow-image": `url("${collapsedImage}")`,
          } as CSSProperties;

          return <article className={`home-panel home-panel--${cover}`} key={slug}
            data-home-panel={slug} data-expanded={expanded} style={style}>
            <div className="home-projects__unfold">
              <div className="home-panel__art" aria-hidden="true"
                style={{ viewTransitionName: expanded ? "project-media" : undefined }}>
                <img className="home-panel__narrow" src={collapsedImage} alt="" width={1080} height={1920}
                  decoding="async" loading="eager" />
                <div className="home-panel__wide">
                  <img className="home-panel__photograph" src={expandedImage} alt="" width={2560} height={1440}
                    decoding="async" loading="eager" />
                </div>
                {cover === "erasmus" && <img className="home-panel__signature" src={`${homeMedia}/erasmus/logo.svg`} alt=""
                  width={403} height={100} decoding="async" fetchPriority="low" />}
              </div>
              <div className="home-panel__shade" aria-hidden="true" />
              <div className="home-panel__compact" aria-hidden="true"><span>{articleName}</span></div>
              <button type="button" disabled={!imagesReady} className="home-panel__toggle" aria-expanded={expanded} aria-controls={details}
                aria-label={articleName} onClick={() => {
                  if (expanded) return;
                  tap.current = true;
                  select(slug);
                }}>
                <ArrowDown aria-hidden="true" size={18} strokeWidth={1.5} />
              </button>
              <div className="home-panel__details" id={details} aria-hidden={!expanded}>
                <h3 className="home-panel__title"><span>{articleName}</span></h3>
                <div className="home-panel__copy">
                  {subtitle && <p className="home-panel__subtitle">{subtitle[language]}</p>}
                  <p className="home-panel__description">{description[language]}</p>
                  {keywords && <p className="home-panel__keywords">{keywords}</p>}
                </div>
              </div>
              <ProjectTransition slug={slug} className="home-panel__route" aria-label={`${ui.explore[language]} · ${articleName}`}
                onFocus={() => { if (isDesktop()) select(slug); }}>
                <span>{ui.explore[language]}</span>
              </ProjectTransition>
            </div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}
