"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { homeDesktop, homeMedia, homeProjects } from "@/content/home";
import { copy, ui, type ProjectSlug } from "@/content/site";
import { HomeCurve } from "./HomeCurve";
import { ProjectTransition } from "./ProjectTransition";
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

function panelState(expanded: boolean) {
  return {
    "--panel-size": expanded ? 1 : 0,
    "--composition": expanded ? 1 : 0,
    "--compact-visible": expanded ? 0 : 1,
    "--title-visible": expanded ? 1 : 0,
    "--copy-visible": expanded ? 1 : 0,
  };
}

export default function ExpandingImageAccordion() {
  const { language } = useLanguage();
  const [active, setActive] = useState<ProjectSlug>(defaultProject);
  const current = useRef<ProjectSlug>(defaultProject);
  const track = useRef<HTMLDivElement>(null);
  const motion = useRef<gsap.core.Timeline | null>(null);
  const tap = useRef(false);

  useLayoutEffect(() => {
    const region = track.current;
    if (!region) return;
    const preference = window.matchMedia(reducedQuery);
    const context = gsap.context(() => {
      gsap.set("[data-home-panel]", {
        "--panel-size": (index: number) => index === 0 ? 1 : 0,
        "--composition": (index: number) => index === 0 ? 1 : 0,
        "--compact-visible": (index: number) => index === 0 ? 0 : 1,
        "--title-visible": (index: number) => index === 0 ? 1 : 0,
        "--copy-visible": (index: number) => index === 0 ? 1 : 0,
      });
    }, region);
    function syncPreference() {
      motion.current?.kill();
      region?.querySelectorAll<HTMLElement>("[data-home-panel]").forEach((panel) => {
        gsap.set(panel, panelState(panel.dataset.homePanel === current.current));
      });
      ScrollTrigger.refresh();
    }
    preference.addEventListener("change", syncPreference);
    return () => {
      preference.removeEventListener("change", syncPreference);
      motion.current?.kill();
      context.revert();
    };
  }, []);

  useLayoutEffect(() => {
    if (active === current.current || !track.current) return;
    current.current = active;
    motion.current?.kill();
    const panels = [...track.current.querySelectorAll<HTMLElement>("[data-home-panel]")];
    const reduce = window.matchMedia(reducedQuery).matches;
    const mobile = !isDesktop();
    const selectedByTap = tap.current;
    tap.current = false;

    function afterExpansion() {
      if (!mobile) return;
      ScrollTrigger.refresh();
      if (selectedByTap) {
        panels.find((panel) => panel.dataset.homePanel === active)?.scrollIntoView({
          block: "nearest", behavior: reduce ? "instant" : "smooth",
        });
      }
    }

    if (reduce) {
      panels.forEach((panel) => gsap.set(panel, panelState(panel.dataset.homePanel === active)));
      afterExpansion();
      return;
    }

    const timeline = gsap.timeline({ onComplete: afterExpansion });
    for (const panel of panels) {
      const expanded = active === panel.dataset.homePanel;
      const state = panelState(expanded);
      timeline
        .to(panel, { "--panel-size": state["--panel-size"], ease: "power3.inOut", duration: .8 }, 0)
        .to(panel, { "--composition": state["--composition"], ease: "power2.inOut", duration: .55 }, .1)
        .to(panel, { "--compact-visible": state["--compact-visible"], ease: "power2.out", duration: .23 }, expanded ? 0 : .18)
        .to(panel, { "--title-visible": state["--title-visible"], ease: "power3.out", duration: expanded ? .40 : .23 }, expanded ? .34 : 0)
        .to(panel, { "--copy-visible": state["--copy-visible"], ease: "power2.out", duration: expanded ? .40 : .19 }, expanded ? .43 : 0);
    }
    motion.current = timeline;
  }, [active]);

  return <section className="home-projects" id="projects" aria-labelledby="home-projects-title" tabIndex={-1}>
    <div className="home-projects__backdrop" aria-hidden="true" />
    <HomeCurve section="projects" />
    <h2 className="home-scene-heading home-projects__title" id="home-projects-title">
      <span data-scene-heading>{copy("Projets & expériences", "Projects & experiences")[language]}<span>.</span></span>
    </h2>
    <div className="home-projects__track" ref={track}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && isDesktop()) setActive(defaultProject);
      }}
      onBlur={(event) => {
        if (isDesktop() && !event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) {
          setActive(defaultProject);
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
          "--wide-image": `url("${expandedImage}")`,
        } as CSSProperties;

        return <article className={`home-panel home-panel--${cover}`} key={slug}
          data-home-panel={slug} data-expanded={expanded} style={style}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse" && isDesktop()) setActive(slug);
          }}>
          <div className="home-projects__unfold">
            <div className="home-panel__art" aria-hidden="true"
              style={{ viewTransitionName: expanded ? "project-media" : undefined }}>
              <img className="home-panel__narrow" src={collapsedImage} alt="" width={1080} height={1920}
                decoding="async" fetchPriority="low" />
              <div className="home-panel__wide">
                <img className="home-panel__photograph" src={expandedImage} alt="" width={2560} height={1440}
                  decoding="async" fetchPriority="low" />
              </div>
              {cover === "erasmus" && <img className="home-panel__signature" src={`${homeMedia}/erasmus/logo.svg`} alt=""
                width={403} height={100} decoding="async" fetchPriority="low" />}
            </div>
            <div className="home-panel__shade" aria-hidden="true" />
            <div className="home-panel__compact" aria-hidden="true"><span>{articleName}</span></div>
            <button type="button" className="home-panel__toggle" aria-expanded={expanded} aria-controls={details}
              aria-label={articleName} onClick={() => {
                if (expanded) return;
                tap.current = true;
                setActive(slug);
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
              onFocus={() => { if (isDesktop()) setActive(slug); }}>
              <span>{ui.explore[language]}</span><ArrowUpRight aria-hidden="true" size={20} strokeWidth={1.5} />
            </ProjectTransition>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
