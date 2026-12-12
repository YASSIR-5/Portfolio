"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Crosshair } from "lucide-react";
import { copy, type Text } from "@/content/site";
import { useLanguage } from "./SiteShell";
import type { CameraPose, ModelPart } from "./ModelCanvas";

const ModelCanvas = dynamic(() => import("./ModelCanvas"), { ssr: false });

export type InspectablePart = ModelPart & { label: Text; description: Text };

export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export function useVisualPreferences() {
  const [value, setValue] = useState({ reduce: false, compact: false });
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia("(max-width: 760px)");
    const update = () => setValue({ reduce: reduced.matches, compact: compact.matches });
    update();
    reduced.addEventListener("change", update);
    compact.addEventListener("change", update);
    return () => {
      reduced.removeEventListener("change", update);
      compact.removeEventListener("change", update);
    };
  }, []);
  return value;
}

export function useNearViewport(root: React.RefObject<HTMLElement | null>, margin = "280px 0px", once = true) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setNear(entry.isIntersecting);
      if (once && entry.isIntersecting) observer.disconnect();
    }, { rootMargin: margin });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [root, margin, once]);
  return near;
}

export function useScrollProgress(root: React.RefObject<HTMLElement | null>, enabled: boolean) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!root.current || !enabled) return;
    const element = root.current;
    let pending = 0;
    const update = () => {
      pending = 0;
      const bounds = element.getBoundingClientRect();
      const distance = Math.max(bounds.height - window.innerHeight * 0.71, 1);
      const next = Math.max(0, Math.min(1, (window.innerHeight * 0.14 - bounds.top) / distance));
      setProgress(Math.round(next * 240) / 240);
    };
    const queue = () => { if (!pending) pending = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      if (pending) cancelAnimationFrame(pending);
    };
  }, [root, enabled]);
  return progress;
}

function TechnicalHotspot({ part, selected, onSelect, remember }: {
  part: InspectablePart; selected: boolean; onSelect: () => void; remember: (button: HTMLButtonElement | null) => void;
}) {
  const { language } = useLanguage();
  return <button type="button" ref={remember} className="hotspot" aria-label={part.label[language]} aria-pressed={selected} onClick={onSelect}><Crosshair size={19} /></button>;
}

const emptyParts: InspectablePart[] = [];

export default function ExplodedModel({ source, parts = emptyParts, reveal, exploded, focusCamera, still, separated, hero = false, scroll = false }: {
  source: string; parts?: InspectablePart[]; reveal: CameraPose; exploded: CameraPose; focusCamera?: CameraPose;
  still: string; separated?: string; hero?: boolean; scroll?: boolean;
}) {
  const { language } = useLanguage();
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const markers = useRef(new Map<string, HTMLButtonElement>());
  const near = useNearViewport(root);
  const visible = useNearViewport(viewport, "120px 0px", false);
  const { reduce, compact } = useVisualPreferences();
  const scrollEnabled = scroll && !compact && !reduce;
  const scrollProgress = useScrollProgress(root, scrollEnabled && near);
  const [manual, setManual] = useState<number | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const onReady = useCallback((value: boolean) => setReady(value), []);
  const progress = manual ?? (scrollEnabled ? scrollProgress : 0);
  const selectedPart = parts.find((part) => part.node === selected);
  const setPart = (node: string) => {
    setSelected((value) => value === node ? null : node);
    setManual(0.52);
  };
  return <div ref={root} className={`model-root${hero ? " model-hero" : ""}${scrollEnabled ? " model-scroll" : ""}`}>
    <div className="model-sticky">
      <div className="model-viewport" ref={viewport}>
        <img className={`model-poster ${ready ? "poster-hidden" : ""}`}
          src={separated && progress > 0.22 && progress < 0.85 ? separated : still}
          alt={copy("Rendu CAO ENIAC", "ENIAC CAD render")[language]} loading={hero ? "eager" : "lazy"} />
        {near && (!hero || !reduce) && <div className="model-canvas" style={{ opacity: ready ? 1 : 0 }}>
          <SceneBoundary><ModelCanvas source={source} parts={parts} reveal={reveal} exploded={exploded} focusCamera={focusCamera} progress={progress} selected={selected} hero={hero} animate={!reduce} running={visible} markers={markers} onReady={onReady} /></SceneBoundary>
        </div>}
        {ready && progress > 0.24 && progress < 0.8 && parts.filter((part) => part.hotspotLocalM).map((part) => <TechnicalHotspot key={part.node}
          part={part} selected={part.node === selected} onSelect={() => setPart(part.node)}
          remember={(button) => { if (button) markers.current.set(part.node, button); else markers.current.delete(part.node); }} />)}
        {!hero && <span className="model-mark small-label">CAO / CAD</span>}
      </div>
      {!hero && <div className="model-ui">
        <div className="model-controls">
          <div className="chip-row">
            <button type="button" className="chip" aria-pressed={progress < 0.05 || progress > 0.96} onClick={() => { setManual(0); setSelected(null); }}>{copy("Assemblé", "Assembled")[language]}</button>
            <button type="button" className="chip" aria-pressed={progress >= 0.42 && progress <= 0.65} onClick={() => setManual(0.52)}>{copy("Éclaté", "Exploded")[language]}</button>
            {scrollEnabled && manual !== null && <button className="chip" onClick={() => { setManual(null); setSelected(null); }}>{copy("Suivre le défilement", "Follow scroll")[language]}</button>}
          </div>
          <input type="range" min="0" max="100" step="1" value={Math.round(progress * 100)}
            aria-label={copy("Progression de l’assemblage", "Assembly progress")[language]}
            onChange={(event) => setManual(Number(event.currentTarget.value) / 100)} />
        </div>
        <div className="chip-row model-parts" aria-label={copy("Pièces du modèle", "Model parts")[language]}>
          {parts.filter(({ hotspotLocalM }) => hotspotLocalM).map((part) => <button key={part.node} className="chip" onClick={() => setPart(part.node)} aria-pressed={selected === part.node}>{part.label[language]}</button>)}
        </div>
        <p className="part-description" aria-live="polite">{selectedPart?.description[language] ?? copy("Sélectionnez une pièce pour l’inspecter.", "Select a part to inspect it.")[language]}</p>
      </div>}
    </div>
  </div>;
}
