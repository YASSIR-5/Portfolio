"use client";

import { X } from "lucide-react";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/SiteShell";
import { galleryPhotos } from "@/content/erasmus";
import { copy } from "@/content/site";

type Point = { x: number; y: number };
type Quad = [Point, Point, Point, Point];
type Flight = {
  source: HTMLButtonElement;
  start: Quad;
  end: Quad;
  width: number;
  height: number;
  opacity: number;
  progress: number;
  scroll: number;
  closing: boolean;
};

const reducedMotion = "(prefers-reduced-motion: reduce)";
const illustration = copy("Image illustrative générée", "Generated illustrative image");
const corners = ["top-left", "top-right", "bottom-right", "bottom-left"] as const;

function projectedCorners(photo: HTMLButtonElement): Quad {
  const anchors = photo.querySelectorAll(".erasmus-photo__corner");
  const point = (index: number) => {
    const { x, y } = anchors[index].getBoundingClientRect();
    return { x, y };
  };
  return [point(0), point(1), point(2), point(3)];
}

function fittedCorners(viewer: HTMLDialogElement, aspect: number): Quad {
  const { clientWidth, clientHeight } = viewer;
  const padding = clientWidth < 650 ? 17 : 58;
  const width = Math.min(clientWidth - padding * 2, (clientHeight - 130) * aspect);
  const height = width / aspect;
  const x = (clientWidth - width) / 2;
  const y = (clientHeight - height) / 2 - 12;
  return [{ x, y }, { x: x + width, y }, { x: x + width, y: y + height }, { x, y: y + height }];
}

// Map the overlay's rectangular border to the four projected corners of the
// source photograph. The last row of the transform carries its perspective.
function photoMatrix([a, b, c, d]: Quad, width: number, height: number) {
  const bx = b.x - c.x;
  const by = b.y - c.y;
  const dx = d.x - c.x;
  const dy = d.y - c.y;
  const cx = a.x - b.x + c.x - d.x;
  const cy = a.y - b.y + c.y - d.y;
  const determinant = bx * dy - dx * by;
  const u = (cx * dy - dx * cy) / determinant;
  const v = (bx * cy - cx * by) / determinant;
  return `matrix3d(${[
    (b.x - a.x + u * b.x) / width, (b.y - a.y + u * b.y) / width, 0, u / width,
    (d.x - a.x + v * d.x) / height, (d.y - a.y + v * d.y) / height, 0, v / height,
    0, 0, 1, 0, a.x, a.y, 0, 1,
  ].join(",")})`;
}

export default function ErasmusGallery() {
  const { language } = useLanguage();
  const stage = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const flight = useRef<Flight | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  useLayoutEffect(() => {
    const gallery = stage.current;
    const viewer = dialog.current;
    if (!gallery || !viewer) return;
    gsap.registerPlugin(ScrollTrigger);
    const photos = [...gallery.querySelectorAll<HTMLButtonElement>(".erasmus-photo")];
    const pictures = photos.map(photo => photo.querySelector("img")!);
    function loadPicture(picture: HTMLImageElement) {
      if (!picture.hasAttribute("src") && picture.dataset.source) picture.src = picture.dataset.source;
    }
    const media = gsap.matchMedia();
    const blockWheel = (event: WheelEvent) => event.preventDefault();
    viewer.addEventListener("wheel", blockWheel, { passive: false });

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gallery.dataset.motion = "";
      const turn = { value: 0 };
      let radius = 0;
      let pitch = 0;
      let near = false;
      let paintedFirst = 0;
      let paintedLast = -1;
      const approach = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        near = true;
        approach.disconnect();
        draw();
      }, { rootMargin: "540px 0px" });
      approach.observe(gallery);
      function measure() {
        const { clientWidth: width, clientHeight: height } = gallery!;
        radius = Math.min(width * .32, 490);
        pitch = height * (width <= 760 ? .172 : .16);
      }

      function draw() {
        gallery!.style.setProperty("--spiral-progress", String(turn.value / (photos.length - 1)));
        const first = Math.max(0, Math.ceil(turn.value - 3.1));
        const last = Math.min(photos.length - 1, Math.floor(turn.value + 3.1));
        for (let index = paintedFirst; index <= paintedLast; index++) {
          if (index >= first && index <= last) continue;
          photos[index].style.visibility = "hidden";
          photos[index].tabIndex = -1;
        }
        for (let index = first; index <= last; index++) {
          const photo = photos[index];
          const offset = index - turn.value;
          const angle = offset * .89;
          const distance = Math.abs(offset);
          photo.style.transform = `translate(-50%, -50%) translate3d(${Math.sin(angle) * radius}px,${offset * pitch}px,${(Math.cos(angle) - 1) * radius}px) rotateY(${Math.sin(angle) * 47}deg) rotateZ(${Math.sin(angle) * 6}deg)`;
          photo.style.opacity = String(Math.max(0, 1 - Math.max(0, distance - .55) * .282));
          photo.style.visibility = "visible";
          photo.tabIndex = distance < 1.55 ? 0 : -1;
        }
        paintedFirst = first;
        paintedLast = last;
        if (near) {
          const ahead = Math.min(photos.length - 1, last + 2);
          for (let index = Math.max(0, first - 2); index <= ahead; index++) {
            if (pictures[index].loading !== "eager") pictures[index].loading = "eager";
            loadPicture(pictures[index]);
          }
        }
      }

      measure();
      draw();
      gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: gallery, start: "top top",
          end: () => {
            const step = Math.min(235, Math.max(155, gallery.offsetHeight * .245));
            return `+=${Math.max(gallery.offsetHeight * 4.65, (photos.length - 1) * step)}`;
          },
          pin: true, scrub: true, invalidateOnRefresh: true,
          onRefresh() { measure(); draw(); },
        },
        onUpdate: draw,
      }).to(turn, { value: photos.length - 1 });
      return () => {
        approach.disconnect();
        delete gallery.dataset.motion;
        gallery.style.removeProperty("--spiral-progress");
        for (const photo of photos) {
          photo.style.removeProperty("transform");
          photo.style.removeProperty("opacity");
          photo.style.removeProperty("visibility");
          photo.tabIndex = 0;
        }
      };
    });
    media.add(reducedMotion, () => {
      pictures.forEach(loadPicture);
      photos.forEach(photo => { photo.tabIndex = 0; });
    });

    return () => {
      media.revert();
      viewer.removeEventListener("wheel", blockWheel);
      if (flight.current) gsap.killTweensOf(flight.current);
    };
  }, []);

  function drawFlight() {
    const motion = flight.current;
    const viewer = dialog.current;
    const overlay = image.current;
    if (!motion || !viewer || !overlay) return;
    const progress = motion.progress;
    const mix = (from: Point, to: Point) => ({
      x: gsap.utils.interpolate(from.x, to.x, progress),
      y: gsap.utils.interpolate(from.y, to.y, progress),
    });
    const [a,b,c,d] = motion.start;
    const [w,x,y,z] = motion.end;
    overlay.style.transform = photoMatrix([mix(a,w), mix(b,x), mix(c,y), mix(d,z)], motion.width, motion.height);
    overlay.style.opacity = String(gsap.utils.interpolate(motion.opacity, 1, progress));
    viewer.style.setProperty("--viewer-progress", String(progress));
  }

  function expand(source: HTMLButtonElement, index: number) {
    const viewer = dialog.current;
    const picture = source.querySelector("img");
    if (!viewer || !picture || !picture.naturalWidth || viewer.open) return;
    const start = projectedCorners(source);
    const width = source.offsetWidth;
    const height = source.offsetHeight;
    const opacity = Number(getComputedStyle(source).opacity);
    const asset = galleryPhotos[index];
    const scroll = window.scrollY;
    flushSync(() => setSelected(index));
    viewer.showModal();
    const overlay = image.current!;
    overlay.style.width = `${width}px`;
    overlay.style.height = `${height}px`;
    source.dataset.inViewer = "";
    const reduced = matchMedia(reducedMotion).matches;
    const motion: Flight = {
      source, start, end: fittedCorners(viewer, asset.width / asset.height),
      width, height, opacity, progress: reduced ? 1 : 0, scroll, closing: false,
    };
    flight.current = motion;
    drawFlight();
    if (!reduced) gsap.to(motion, { progress: 1, duration: .68, ease: "power3.inOut", onUpdate: drawFlight });
    if (asset.preview) {
      const full = new Image();
      full.src = asset.image;
      full.decode().then(() => {
        if (flight.current === motion && !motion.closing && image.current) image.current.src = full.src;
      }).catch(() => undefined);
    }
  }

  function close() {
    const motion = flight.current;
    const viewer = dialog.current;
    if (!motion || !viewer || motion.closing) return;
    motion.closing = true;
    if (Math.abs(window.scrollY - motion.scroll) > 1) {
      window.scrollTo({ top: motion.scroll, behavior: "instant" });
      ScrollTrigger.update();
    }
    const finish = () => {
      delete motion.source.dataset.inViewer;
      viewer.close();
      viewer.style.removeProperty("--viewer-progress");
      flight.current = null;
      setSelected(null);
      motion.source.focus({ preventScroll: true });
    };
    gsap.killTweensOf(motion);
    if (matchMedia(reducedMotion).matches) {
      finish();
      return;
    }
    motion.start = projectedCorners(motion.source);
    gsap.to(motion, { progress: 0, duration: .55, ease: "power3.inOut", onUpdate: drawFlight, onComplete: finish });
  }

  const photo = selected === null ? null : galleryPhotos[selected];
  return <>
    <div className="erasmus-gallery__stage" ref={stage}>
      <div className="erasmus-gallery__space">
        {galleryPhotos.map((item, index) =>
          <button type="button" className="erasmus-photo" key={item.id} data-photo={item.id} tabIndex={index <= 1 ? 0 : -1}
            style={{ "--photo-ratio": item.width / item.height } as CSSProperties}
            aria-label={item.placeholder ? `${item.alt[language]} · ${illustration[language]}` : item.alt[language]}
            onClick={event => expand(event.currentTarget, index)}>
            <img src={index <= 2 ? item.preview ?? item.image : undefined} data-source={item.preview ?? item.image} alt="" width={item.width} height={item.height}
              loading="lazy" decoding="async" />
            {corners.map(corner => <span className="erasmus-photo__corner" data-corner={corner} key={corner} aria-hidden="true" />)}
          </button>)}
      </div>
      <div className="erasmus-gallery__progress" aria-hidden="true"><span /></div>
    </div>
    <dialog className="erasmus-viewer" ref={dialog} aria-label={copy("Photographie agrandie", "Enlarged photograph")[language]}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      onCancel={event => { event.preventDefault(); close(); }}
      onKeyDown={event => {
        if (["PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown"].includes(event.key)) event.preventDefault();
      }}>
      <div className="erasmus-viewer__shade" aria-hidden="true" />
      {photo && <img className="erasmus-viewer__image" ref={image} src={photo.preview ?? photo.image} alt={photo.alt[language]} />}
      <button className="erasmus-viewer__close" type="button" aria-label={copy("Fermer la photographie", "Close photograph")[language]}
        onClick={close}><X size={24} strokeWidth={1.6} aria-hidden="true" /></button>
      {photo && <p className="erasmus-viewer__caption">{photo.placeholder ? illustration[language] : photo.caption?.[language]}</p>}
    </dialog>
  </>;
}
