"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { ui, type Text } from "@/content/site";
import { useLanguage } from "./SiteShell";

export type MediaItem = { image: string; alt: Text; caption?: Text };

export function MediaLightbox({ items, active, onChange }: { items: MediaItem[]; active: number | null; onChange: (value: number | null) => void }) {
  const { language } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const open = active !== null;
  const item = open ? items[active] : null;
  useEffect(() => {
    const target = dialog.current;
    if (!target) return;
    if (open && !target.open) target.showModal();
    if (!open && target.open) target.close();
  }, [open]);
  function cycle(step: number) {
    if (active !== null) onChange((active + step + items.length) % items.length);
  }
  return <dialog ref={dialog} className="media-lightbox" aria-label={item?.caption?.[language] ?? item?.alt[language]} onClose={() => onChange(null)}
    onKeyDown={(event) => {
      if (!item || items.length < 2) return;
      if (event.key === "ArrowLeft") { event.preventDefault(); cycle(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); cycle(1); }
    }}
    onClick={(event) => { if (event.target === event.currentTarget) onChange(null); }}>
    {item && <div className="lightbox-content">
      <button className="icon-button dialog-close" onClick={() => onChange(null)} aria-label={ui.close[language]} autoFocus><X size={25} /></button>
      <img src={item.image} alt={item.alt[language]} />
      <div className="lightbox-caption">
        {items.length > 1 && <button className="chip" onClick={() => cycle(-1)}>{ui.previous[language]}</button>}
        <p>{item.caption?.[language] ?? item.alt[language]}</p>
        {items.length > 1 && <button className="chip" onClick={() => cycle(1)}>{ui.next[language]}</button>}
      </div>
    </div>}
  </dialog>;
}
