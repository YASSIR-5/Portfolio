import { heroAssets } from "@/content/hero-assets";

// Pixel positions of the bright ridge in the original 1290 × 134 gold-arc.webp.
// The endpoints follow the ridge into the transparent ends of the artwork.
const ridge = [119, 104, 89, 76, 65, 57, 50, 44, 41, 39, 39, 41, 44, 48, 54, 61, 71, 82, 95, 111, 126];
const imageHeight = 134;
const ridgeBase = 126;
const ridgeDepth = 87;
const mix = (start: number, end: number, value: number) => start + (end - start) * value;

export function attachCurtain(section: HTMLElement, originalArc?: HTMLElement) {
  const overlay = section.querySelector<SVGSVGElement>(".home-curve");
  const backdrop = section.querySelector<HTMLElement>("[data-curtain-backdrop]");
  const mask = overlay?.querySelector("[data-curve-mask]");
  const edge = overlay?.querySelector("[data-curve-edge]");
  const art = overlay?.querySelector("[data-curve-art]");
  if (!overlay || !backdrop || !mask || !edge || !art) return;

  let width = 0;
  let height = 0;
  let overlap = 0;
  let initial = { left: 0, width: 0, height: 0, base: 0 };
  const attributes = (element: Element, values: Record<string, number | string>) => {
    for (const [name, value] of Object.entries(values)) element.setAttribute(name, String(value));
  };

  return {
    measure(distance: number) {
      width = section.clientWidth;
      height = section.offsetHeight;
      const arc = originalArc?.getBoundingClientRect();
      const hero = originalArc?.closest(".home-hero")?.getBoundingClientRect();
      initial = arc && hero ? {
        left: arc.left - hero.left,
        width: arc.width,
        height: arc.height,
        base: arc.top - hero.bottom + arc.height * ridgeBase / imageHeight,
      } : { left: 0, width, height: 0, base: 0 };
      overlap = Math.ceil(Math.max(distance * .12, initial.height * ridgeDepth / imageHeight - initial.base) + 10);
      section.style.setProperty("--curtain-overlap", `${overlap}px`);
    },
    draw(progress: number, distance: number) {
      const spreading = Math.min(progress / .18, 1);
      const left = mix(initial.left, 0, spreading);
      const span = mix(initial.width, width, spreading);
      const baseline = mix(initial.base, 0, spreading) - 2 * progress;
      const referenceHeight = distance * .12 * imageHeight / ridgeDepth;
      const artHeight = mix(initial.height, referenceHeight, spreading) * (1 - progress);
      const artTop = baseline - artHeight * ridgeBase / imageHeight;
      const last = ridge.length - 1;
      const points = ridge.map((y, index) => {
        const x = left + span * index / last;
        return [x, artTop + artHeight * y / imageHeight];
      });

      // Extend the ridge at each side while the original artwork opens to full width.
      // The visible line and the backdrop cut always share these coordinates.
      const path = (offset: number) => {
        const [start, end] = [points[0][1], points[last][1]];
        const trace = points.map(([x, y]) => `L${x.toFixed(2)} ${(offset + y).toFixed(2)}`).join("");
        return `M0 ${(offset + start).toFixed(2)}${trace}L${width} ${(offset + end).toFixed(2)}`;
      };
      attributes(mask, { d: `${path(overlap)}V${height + overlap + 5}H0Z` });
      attributes(edge, { d: path(0), opacity: spreading * Math.min((1 - progress) / .025, 1) });
      attributes(art, {
        x: left, y: artTop, width: span, height: artHeight,
        opacity: .91 * Math.min((1 - progress) / .025, 1),
      });
      if (originalArc) {
        // Blend the projects color into the approved hero's bottom shading at the starting frame.
        const feather = overlap * Math.max(0, 1 - progress / .11);
        backdrop.style.setProperty("--curtain-feather", `${feather}px`);
      }
    },
    reset() {
      section.style.removeProperty("--curtain-overlap");
      backdrop.style.removeProperty("--curtain-feather");
    },
  };
}

export function HomeCurve({ section }: { section: "projects" | "contact" }) {
  const gold = `${section}-gold`;
  return <svg className="home-curve" aria-hidden="true">
    <defs>
      <clipPath id={`${section}-curve`} clipPathUnits="userSpaceOnUse">
        <path data-curve-mask />
      </clipPath>
      <linearGradient id={gold}>
        <stop stopColor="#cda365" stopOpacity=".33" />
        <stop offset=".24" stopColor="#e4bc81" stopOpacity=".66" />
        <stop offset=".62" stopColor="#ffe4ae" stopOpacity=".64" />
        <stop offset="1" stopColor="#d7ad74" stopOpacity=".33" />
      </linearGradient>
    </defs>
    <path data-curve-edge className="home-curve__edge" stroke={`url(#${gold})`} />
    <image className="home-curve__art" data-curve-art href={heroAssets.goldArc} preserveAspectRatio="none" />
  </svg>;
}
