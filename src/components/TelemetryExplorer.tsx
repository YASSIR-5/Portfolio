"use client";

import { useState } from "react";
import { copy, type Text } from "@/content/site";
import { useLanguage } from "./SiteShell";
import demoData from "@/content/evidence/bleu-telemetry.json";

const metrics = {
  heart_rate_bpm: { label: copy("Fréquence cardiaque", "Heart rate"), unit: "BPM", color: "#70ccff" },
  radiation_rate_usv_h: { label: copy("Débit de dose", "Radiation dose rate"), unit: "µSv/h", color: "#ffc87c" },
  sleep_hours: { label: copy("Durée du sommeil", "Sleep duration"), unit: "h", color: "#b9aceb" },
  wellbeing: { label: copy("Bien-être", "Wellbeing"), unit: "/ 5", color: "#99e5bd" },
} as const;
type Metric = keyof typeof metrics;
type Aggregation = "raw" | "hourly" | "daily";
const intervals: Record<Aggregation, Text> = {
  raw: copy("Mesures · 15 min", "Samples · 15 min"),
  hourly: copy("Horaire", "Hourly"),
  daily: copy("Journalier", "Daily"),
};

export function TelemetryExplorer() {
  const { language } = useLanguage();
  const [metric, setMetric] = useState<Metric>("heart_rate_bpm");
  const [interval, setInterval] = useState<Aggregation>("hourly");
  const [selected, setSelected] = useState<number | null>(null);
  const [rating, setRating] = useState<"energy" | "perceived_stress">("energy");
  const spec = metrics[metric];
  const discrete = metric === "sleep_hours" || metric === "wellbeing";
  const displayedInterval = discrete ? "daily" : interval;
  const series = metric === "wellbeing" ? null : demoData.telemetry[metric].series[displayedInterval];
  const values = series ? (Array.isArray(series.values) ? series.values : series.values.mean)
    : demoData.daily_checkins.records.map((record) => record[rating]);
  const allDays = series ? series.mission_day : demoData.daily_checkins.records.map((record) => record.mission_day);
  const viewCount = displayedInterval === "daily" ? 30 : displayedInterval === "raw" ? 96 : 48;
  const shown = values.slice(-viewCount);
  const days = allDays.slice(-viewCount);
  const times = series?.timestamps.slice(-viewCount) ?? [];
  const numeric = shown.filter((value): value is number => typeof value === "number");
  const min = metric === "wellbeing" ? 1 : numeric.length ? Math.min(...numeric) * 0.96 : 0;
  const max = metric === "wellbeing" ? 5 : numeric.length ? Math.max(...numeric) * 1.04 + 0.0001 : 1;
  const active = Math.max(0, Math.min(shown.length - 1, selected ?? shown.length - 1));
  const x = (n: number) => 56 + n / Math.max(1, shown.length - 1) * 686;
  const y = (value: number) => 215 - (value - min) / (max - min) * 175;
  const path = shown.map((value, index) => value === null ? "" : `${index === 0 || shown[index - 1] === null ? "M" : "L"} ${x(index)} ${y(value)}`).join(" ");
  const formatted = (n: number | null) => n === null ? "—" : new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(n);
  const activeValue = shown[active];
  const dayLabel = (index: number) => {
    const prefix = copy("Jour", "Day")[language] + " " + days[index];
    return displayedInterval !== "daily" && times[index] ? prefix + " · " + times[index].slice(11, 16) + " UTC" : prefix;
  };

  return <section className="telemetry" aria-label={copy("Télémétrie de démonstration", "Demonstration telemetry")[language]}>
    <div className="chip-row chart-metrics">
      {(Object.keys(metrics) as Metric[]).map((id) => <button key={id} className="chip" aria-pressed={metric === id} onClick={() => { setMetric(id); setSelected(null); }}>{metrics[id].label[language]}</button>)}
    </div>
    <div className="chart-header">
      <div>
        <p className="small-label chart-disclosure">{metric === "wellbeing" ? copy("Notes illustratives", "Illustrative ratings")[language] : copy("Télémétrie synthétique · Mission 2035", "Synthetic telemetry · Mission 2035")[language]}</p>
        <div className="chart-reading" aria-live="polite"><strong>{formatted(shown[active])}</strong> {spec.unit} <small>{dayLabel(active)}</small></div>
      </div>
      {metric === "wellbeing"
        ? <div className="chip-row">
          <button className="chip" aria-pressed={rating === "energy"} onClick={() => setRating("energy")}>{copy("Énergie", "Energy")[language]}</button>
          <button className="chip" aria-pressed={rating === "perceived_stress"} onClick={() => setRating("perceived_stress")}>{copy("Stress perçu", "Perceived stress")[language]}</button>
        </div>
        : metric === "sleep_hours" ? <span className="small-label">{intervals.daily[language]}</span>
        : <div className="chip-row">
          {(Object.keys(intervals) as Aggregation[]).map((id) => <button key={id} className="chip" aria-pressed={interval === id}
            onClick={() => { setInterval(id); setSelected(null); }}>{intervals[id][language]}</button>)}
        </div>}
    </div>
    <svg viewBox="0 0 760 247" className="telemetry-graph" role="img" aria-label={spec.label[language] + " · " + spec.unit}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const point = ((event.clientX - bounds.left) / bounds.width * 760 - 56) / 686;
        setSelected(Math.round(Math.min(1, Math.max(0, point)) * (shown.length - 1)));
      }}>
      {[0, 0.25, 0.5, 0.75, 1].map((step) => <g key={step}>
        <line x1="56" x2="742" y1={y(min + (max - min) * step)} y2={y(min + (max - min) * step)} />
        <text x="46" y={y(min + (max - min) * step) + 4} textAnchor="end">{formatted(min + (max - min) * step)}</text>
      </g>)}
      <path d={path} fill="none" stroke={spec.color} strokeWidth="2.6" strokeLinejoin="round" />
      {discrete && shown.map((value, index) => value !== null && <circle key={index} cx={x(index)} cy={y(value)} r="3" fill={spec.color} />)}
      <line className="chart-guide" x1={x(active)} x2={x(active)} y1="30" y2="217" />
      {activeValue !== null && <circle cx={x(active)} cy={y(activeValue)} r="5.6" fill={spec.color} />}
      <text x="56" y="239">{dayLabel(0)}</text>
      <text x="742" y="239" textAnchor="end">{dayLabel(shown.length - 1)}</text>
    </svg>
    <input type="range" min="0" max={shown.length - 1} value={active} onChange={(event) => setSelected(Number(event.currentTarget.value))}
      aria-label={copy("Sélectionner un point de mesure", "Select a data point")[language]} aria-valuetext={dayLabel(active) + " · " + formatted(shown[active]) + " " + spec.unit} />
    <details className="data-table">
      <summary>{copy("Voir les valeurs du graphique", "View chart values")[language]}</summary>
      <div className="table-scroll">
        <table><thead><tr><th>{copy("Échantillon", "Sample")[language]}</th><th>{spec.label[language]} ({spec.unit})</th></tr></thead>
          <tbody>{shown.map((value, index) => <tr key={index}><td>{dayLabel(index)}</td><td>{formatted(value)}</td></tr>)}</tbody>
        </table>
      </div>
    </details>
  </section>;
}
