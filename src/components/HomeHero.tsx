"use client";

import { useLayoutEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { copy, ui } from "@/content/site";
import { heroAssets } from "@/content/hero-assets";
import { ContactControls, LanguageSwitcher, useLanguage } from "./SiteShell";
import "./home-hero.css";

const art = "/media/personal/hero/";
const introKey = "portfolio-hero-entrance";
const specialty = copy(
  "Électronique · Systèmes embarqués · Intelligence artificielle",
  "Electronics · Embedded systems · Artificial intelligence",
);
const intro = copy(
  "J’aime comprendre comment les systèmes fonctionnent, puis mettre mes idées à l’épreuve en construisant mes propres projets, de l’électronique aux systèmes embarqués et à l’intelligence artificielle.",
  "I enjoy understanding how systems work and putting my ideas to the test by building my own projects, from electronics and embedded systems to artificial intelligence.",
);
const scrollLabel = copy("Défiler pour explorer", "Scroll to explore");

const readyEvent = "portfolio-hero-ready";
const armEntrance = `try {
  if (matchMedia("(prefers-reduced-motion: no-preference)").matches && !location.hash && !sessionStorage.getItem("${introKey}")) {
    const opening = new CSSStyleSheet();
    opening.replaceSync(".home-hero__plate-mask{clip-path:inset(0 0 100%);transform:scale(1.04)}.home-hero__portrait-enter{--portrait-reveal:0%;opacity:0}.home-hero__name-inner{transform:translateY(112%)}.home-hero :is(.home-hero__editorial,.home-hero__nav-group,.home-hero__cue,.home-hero__ornament){opacity:0}");
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, opening];
    const release = () => { document.adoptedStyleSheets = document.adoptedStyleSheets.filter(sheet => sheet !== opening); };
    window.addEventListener("${readyEvent}", release, {once:true});
    setTimeout(release, 2500);
  }
} catch {}`;

export default function HomeHero() {
  const { language } = useLanguage();
  const scene = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = scene.current;
    const projectSection = document.getElementById("projects");
    if (!element || !projectSection) return;
    window.dispatchEvent(new Event(readyEvent));
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const select = gsap.utils.selector(element);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (window.scrollY > 24 || location.hash) return;
      let first = true;
      try {
        first = !sessionStorage.getItem(introKey);
        sessionStorage.setItem(introKey, "1");
      } catch {
        // The layout remains available when session storage is disabled.
      }
      const time = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (first) {
        time.fromTo(select(".home-hero__plate-mask"), { clipPath: "inset(0% 0% 100% 0%)", scale: 1.04 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.7 }, 0)
          .fromTo(select(".home-hero__portrait-enter"), { "--portrait-reveal": "0%", y: 29, opacity: 0 }, { "--portrait-reveal": "113%", y: 0, opacity: 1, duration: 0.9 }, 0.3)
          .fromTo(select(".home-hero__name-inner"), { yPercent: 112 }, { yPercent: 0, duration: 0.63, stagger: 0.14 }, 0.6)
          .fromTo(select(".home-hero__editorial"), { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.39, stagger: 0.10 }, 1)
          .fromTo(select(".home-hero__nav-group"), { y: -7, opacity: 0 }, { y: 0, opacity: 1, duration: 0.33, stagger: 0.07 }, 1.3)
          .fromTo(select(".home-hero__cue"), { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.39 }, 1.5)
          .from(select(".home-hero__ornament"), { opacity: 0, duration: 0.52, stagger: 0.08 }, 0.43);
      } else {
        time.fromTo(select(".home-hero__return"), { opacity: 0.35, y: 8 }, { opacity: 1, y: 0, duration: 0.43, stagger: 0.04 }, 0)
          .fromTo(select(".home-hero__portrait-enter"), { opacity: 0.75 }, { opacity: 1, duration: 0.4 }, 0);
      }

      let bob: gsap.core.Tween | undefined;
      time.call(() => {
        bob = gsap.to(select(".home-hero__cue-arrow"), { y: 4, duration: 1.25, repeat: -1, yoyo: true, ease: "sine.inOut" });
        ScrollTrigger.refresh();
      });
      return () => { bob?.kill(); };
    }, element);

    media.add("(min-width: 761px) and (prefers-reduced-motion: no-preference)", () => {
      const rise = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: element,
          start: "top top",
          end: () => "+=" + element.offsetHeight,
          pin: true,
          pinSpacing: false,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      rise.to(select(".home-hero__plate-drift"), { yPercent: -3.4, scale: 1.055, duration: 1 }, 0)
        .to(select(".home-hero__portrait-drift"), { y: () => -element.offsetHeight * 0.102, duration: 1 }, 0)
        .to(select(".home-hero__copy"), { y: () => -element.offsetHeight * 0.175, duration: 1 }, 0)
        .to(select(".home-hero__circuit"), { y: () => -element.offsetHeight * 0.08, duration: 1 }, 0)
        .to(select(".home-hero__foreground"), { y: () => -element.offsetHeight * 0.095, duration: 1 }, 0)
        .to(select(".home-hero__cue-wrap"), { opacity: 0, y: -21, duration: 0.29 }, 0)
        .fromTo(projectSection, { clipPath: "inset(11% 0 0 0 round 43% 43% 0 0 / 11% 11% 0 0)" },
          { clipPath: "inset(0% 0 0 0 round 0% 0% 0 0 / 0% 0% 0 0)", duration: 0.73 }, 0.14);
    }, element);

    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted || window.scrollY > 24 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(select(".home-hero__return"), { opacity: 0.64 }, { opacity: 1, duration: 0.36, ease: "power3.out" });
    };
    window.addEventListener("pageshow", onPageShow);
    return () => { window.removeEventListener("pageshow", onPageShow); media.revert(); };
  }, []);

  return <>
    <script dangerouslySetInnerHTML={{ __html: armEntrance }} />
    <section ref={scene} className="home-hero" aria-labelledby="home-hero-name">
      <div className="home-hero__scenery" aria-hidden="true">
        <div className="home-hero__plate-drift">
          <div className="home-hero__plate-mask">
            <div className="home-hero__photo-frame">
              <img src={heroAssets.workshop} srcSet={heroAssets.workshopSrcSet} sizes={heroAssets.workshopSizes}
                alt="" className="home-hero__workshop" width="1672" height="941" fetchPriority="high" />
              <img src={art + "workbench.webp"} alt="" className="home-hero__workbench" width="700" height="326" />
            </div>
          </div>
        </div>
        <div className="home-hero__guide home-hero__ornament"><img src={art + "guide.webp"} alt="" /></div>
        <img src={art + "circuit.webp"} className="home-hero__circuit home-hero__ornament" alt="" width="560" height="577" />
        <div className="home-hero__portrait-drift">
          <div className="home-hero__portrait-enter">
            <img src={heroAssets.portrait} srcSet={heroAssets.portraitSrcSet} sizes={heroAssets.portraitSizes}
              alt="" width="1024" height="1536" fetchPriority="high" />
          </div>
        </div>
        <div className="home-hero__shade" />
        <div className="home-hero__foreground">
          <img src={art + "gold-arc.webp"} className="home-hero__arc home-hero__ornament" alt="" width="1290" height="134" />
        </div>
      </div>

      <nav className="home-hero__nav" aria-label={copy("Navigation", "Navigation")[language]}>
        <span className="home-hero__nav-group"><a href="#contact">{ui.contact[language]}</a></span>
        <span className="home-hero__nav-group"><ContactControls compact /></span>
        <span className="home-hero__nav-group"><LanguageSwitcher /></span>
      </nav>

      <div className="home-hero__copy">
        <div className="home-hero__return">
          <h1 id="home-hero-name" className="home-hero__name" aria-label="Yassir Ait Ali.">
            <span className="home-hero__name-line"><span className="home-hero__name-inner">Yassir</span></span>
            <span className="home-hero__name-line"><span className="home-hero__name-inner">Ait Ali<span className="home-hero__period">.</span></span></span>
          </h1>
          <p className="home-hero__specialty home-hero__editorial">{specialty[language]}</p>
          <p className="home-hero__statement home-hero__editorial">
            {language === "fr" ? <>Construire <em>pour</em> comprendre.</> : <>Build <em>to</em> understand.</>}
          </p>
          <p className="home-hero__intro home-hero__editorial">{intro[language]}</p>
        </div>
      </div>

      <div className="home-hero__cue-wrap">
        <a className="home-hero__cue home-hero__return" href="#projects">
          <span className="home-hero__cue-circle"><ArrowDown className="home-hero__cue-arrow" aria-hidden="true" size={29} strokeWidth={1.45} /></span>
          <span>{scrollLabel[language]}</span>
        </a>
      </div>
    </section>
  </>;
}
