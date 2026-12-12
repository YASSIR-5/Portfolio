"use client";

import { useEffect, useState } from "react";
import { copy, type Text } from "@/content/site";
import { useLanguage } from "./SiteShell";

export type FlowStage = { id: string; label: Text; description: Text; zone: Text; coordinate?: [number, number] };
export type FlowEdge = { source: string; target: string };

export default function FlowExplorer({ stages, edges = [], title }: { stages: FlowStage[]; edges?: FlowEdge[]; title: Text }) {
  const { language } = useLanguage();
  const [selected, setSelected] = useState(stages[0]?.id ?? "");
  const stage = stages.find((node) => node.id === selected) ?? stages[0];
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      return;
    }
    const timer = setInterval(() => {
      setSelected((value) => stages[(stages.findIndex(({ id }) => id === value) + 1) % stages.length].id);
    }, 1400);
    return () => clearInterval(timer);
  }, [stages, playing]);
  const hasMap = stages.length > 0 && stages.every(({ coordinate }) => coordinate);
  return <div className="flow-explorer" aria-label={title[language]}>
    <div className={`flow-stages ${hasMap ? "flow-map" : ""}`}>
      {hasMap && <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {edges.map((edge) => {
          const a = stages.find(({ id }) => id === edge.source)?.coordinate;
          const b = stages.find(({ id }) => id === edge.target)?.coordinate;
          if (!a || !b) return null;
          return <path key={`${edge.source}-${edge.target}`} d={`M${a[0]} ${a[1]} C${(a[0]+b[0])/2} ${a[1]}, ${(a[0]+b[0])/2} ${b[1]}, ${b[0]} ${b[1]}`}
            className={edge.source === stage?.id || edge.target === stage?.id ? "signal-active" : ""} />;
        })}
      </svg>}
      {stages.map((node) => <button key={node.id} className="flow-stage" aria-pressed={node.id === stage?.id}
        style={node.coordinate ? { left: `${node.coordinate[0]}%`, top: `${node.coordinate[1]}%` } : undefined}
        onClick={() => { setSelected(node.id); setPlaying(false); }}>
        <span className="small-label">{node.zone[language]}</span><strong>{node.label[language]}</strong>
      </button>)}
    </div>
    {stage && <div className="flow-caption">
      <div aria-live={playing ? "off" : "polite"}><strong>{stage.label[language]}</strong><p>{stage.description[language]}</p></div>
      <button className="chip" onClick={() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setSelected(stages[(stages.findIndex(({ id }) => id === stage.id) + 1) % stages.length].id);
        } else setPlaying(!playing);
      }}>{playing ? copy("Pause", "Pause")[language] : copy("Parcourir le circuit", "Trace the flow")[language]}</button>
    </div>}
  </div>;
}
