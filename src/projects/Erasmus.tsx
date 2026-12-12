"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { copy, ui } from "@/content/site";
import { galleryPhotos, shortFilm, type GalleryPhoto } from "@/content/erasmus";
import { useLanguage } from "@/components/SiteShell";
import { NextProject, ProjectHero, ScrollScene } from "@/components/ProjectLayout";
import { MediaLightbox } from "@/components/MediaLightbox";
import { SceneBoundary, useNearViewport, useScrollProgress, useVisualPreferences } from "@/components/ExplodedModel";

const HelixCanvas = dynamic(() => import("@/components/HelixCanvas"), { ssr: false });
const placeholderNote = copy("Image illustrative générée · En attente des photos originales", "Generated illustrative image · Original photographs pending");

function HelicalPhotoGallery({ items }: { items: GalleryPhoto[] }) {
  const { language } = useLanguage();
  const root = useRef<HTMLDivElement>(null);
  const near = useNearViewport(root);
  const visible = useNearViewport(root, "120px 0px", false);
  const { reduce, compact } = useVisualPreferences();
  const [list, setList] = useState(false);
  const [ready, setReady] = useState(false);
  const [manual, setManual] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const onReady = useCallback(() => setReady(true), []);
  const sticky = !list && !reduce && !compact;
  const scroll = useScrollProgress(root, sticky && near);
  const position = manual ?? scroll * (items.length - 1);
  const index = Math.round(position);
  const active = items[index];
  const setPosition = (value: number) => setManual(Math.max(0, Math.min(items.length - 1, value)));
  const show3D = near && !list && !reduce;

  return <div ref={root} className={`gallery-root ${sticky ? "helix-scroll" : ""}`}>
    <div className="helix-sticky">
      <div className="gallery-controls">
        <div className="chip-row">
          {!reduce && <button className="chip" aria-pressed={!list} onClick={() => setList(false)}>{copy("Spirale 3D", "3D spiral")[language]}</button>}
          <button className="chip" aria-pressed={list || reduce} onClick={() => { setReady(false); setList(true); }}>{copy("Grille photo", "Photo grid")[language]}</button>
          {sticky && manual !== null && <button className="chip" onClick={() => setManual(null)}>{copy("Suivre le défilement", "Follow scroll")[language]}</button>}
        </div>
        {!list && !reduce && <div className="chip-row">
          <button className="chip" disabled={index === 0} onClick={() => setPosition(index - 1)}>{ui.previous[language]}</button>
          <button className="chip" disabled={index === items.length - 1} onClick={() => setPosition(index + 1)}>{ui.next[language]}</button>
        </div>}
      </div>
      {(list || reduce) ? <div className="photo-grid">
        {items.map((photo, n) => <figure key={photo.id}>
          <button className="image-button" onClick={() => setLightbox(n)} aria-label={photo.alt[language]}><img src={photo.image} alt={photo.alt[language]} loading="lazy" /></button>
          <figcaption>{photo.caption?.[language] ?? photo.alt[language]}{photo.date && <time dateTime={photo.date}>{photo.date}</time>}</figcaption>
        </figure>)}
      </div> : <>
        <div className="helix-viewport" tabIndex={0} aria-label={copy("Galerie hélicoïdale. Flèches pour naviguer, Entrée pour ouvrir.", "Helical gallery. Arrow keys navigate, Enter opens.")[language]}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(event.key)) {
              event.preventDefault();
              setPosition(index + (event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1));
            } else if (event.key === "Enter") event.preventDefault();
          }}
          onKeyUp={(event) => {
            if (event.target !== event.currentTarget || event.key !== "Enter") return;
            event.preventDefault();
            setLightbox(index);
          }}>
          {!ready && <button className="helix-poster image-button" onClick={() => setLightbox(index)} aria-label={active.alt[language]}><img src={active.image} alt={active.alt[language]} loading="lazy" /></button>}
          {show3D && <div className="helix-canvas"><SceneBoundary><HelixCanvas items={items} position={position} running={visible} onSelect={setLightbox} onReady={onReady} /></SceneBoundary></div>}
          <div className="helix-vignette" aria-hidden="true" />
        </div>
        <div className="helix-caption">
          <div><p className="small-label">{active.category[language]}</p><strong>{active.caption?.[language] ?? active.alt[language]}</strong>{active.date && <time dateTime={active.date}>{active.date}</time>}</div>
          <button className="chip" onClick={() => setLightbox(index)}>{copy("Agrandir la photo", "Enlarge photo")[language]}</button>
        </div>
        <input type="range" min="0" max={items.length - 1} step="1" value={index} aria-label={copy("Parcourir les photos", "Browse photographs")[language]}
          aria-valuetext={active.caption?.[language] ?? active.alt[language]} onChange={(event) => setPosition(Number(event.currentTarget.value))} />
      </>}
      <p className="media-caption">{placeholderNote[language]}</p>
    </div>
    <MediaLightbox items={items.map((item) => ({
      ...item, caption: item.placeholder ? copy(`${item.caption?.fr} · Image illustrative générée`, `${item.caption?.en} · Generated illustrative image`) : item.caption
    }))} active={lightbox} onChange={setLightbox} />
  </div>;
}

export default function Erasmus() {
  const { language } = useLanguage();
  return <>
    <ProjectHero slug="erasmus" label={copy("Échange international · Berlin", "International exchange · Berlin")}
      title={copy("Erasmus+", "Erasmus+")} lead={copy("À Berlin, deux semaines autour du climat, du storytelling et de la production audiovisuelle.", "Two weeks in Berlin exploring climate, storytelling, and audiovisual production.")}
      image={galleryPhotos[0].image} alt={galleryPhotos[0].alt}>
      <p className="image-credit">{placeholderNote[language]}</p>
    </ProjectHero>
    <ScrollScene title={copy("Berlin, climat et storytelling", "Berlin, climate and storytelling")}
      description={copy("Avec une trentaine de participants, nous avons travaillé en ateliers sur le changement climatique et réalisé ensemble un court métrage de dix minutes.", "Around thirty participants explored climate change in workshops and produced a ten-minute short film together.")}>
      <div className="fact-strip"><div><strong>2</strong><span>{copy("Semaines", "Weeks")[language]}</span></div><div><strong>≈ 30</strong><span>Participants</span></div><div><strong>10 min</strong><span>{copy("Court métrage", "Short film")[language]}</span></div></div>
    </ScrollScene>
    <ScrollScene label={copy("Photographies provisoires", "Placeholder photographs")} title={copy("La galerie en spirale", "The spiral gallery")}
      description={copy("Défilez pour parcourir la spirale ou utilisez les commandes. Ouvrez une image pour la voir en plein écran.", "Scroll through the spiral or use the controls. Open an image to view it full screen.")}>
      <HelicalPhotoGallery items={galleryPhotos} />
    </ScrollScene>
    <ScrollScene title={shortFilm.title}>
      <div className="film-slot">
        {shortFilm.src
          ? <video src={shortFilm.src} poster={shortFilm.poster} controls playsInline preload="none" />
          : <p>{copy("Film de dix minutes · vidéo originale à venir", "Ten-minute film · original video pending")[language]}</p>}
      </div>
    </ScrollScene>
    <NextProject current="erasmus" />
  </>;
}
