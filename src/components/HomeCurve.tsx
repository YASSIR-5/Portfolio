import { heroAssets } from "@/content/hero-assets";

// The measured ridge of gold-arc.webp, sampled across its 1290 × 134 image.
const ridge = [119, 104, 89, 76, 65, 57, 50, 44, 41, 39, 39, 41, 44, 48, 54, 61, 71, 82, 95, 111, 126];
const imageHeight = 134;
const ridgeBase = 126;
const ridgeDepth = 87;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function attachCurtain(stage: HTMLElement, originalArc: HTMLElement) {
  const mask = stage.querySelector("[data-curve-mask]");
  const edge = stage.querySelector("[data-curve-edge]");
  const art = stage.querySelector("[data-curve-art]");
  const hero = originalArc.closest(".home-hero");
  if (!mask || !edge || !art || !hero) return;

  let width = 0;
  let height = 0;
  let opening = { x: 0, width: 0, height: 0, baseline: 0 };

  return {
    measure() {
      width = stage.clientWidth;
      height = stage.clientHeight;
      const arc = originalArc.getBoundingClientRect();
      const bounds = hero.getBoundingClientRect();
      opening = {
        x: arc.left - bounds.left,
        width: arc.width,
        height: arc.height,
        baseline: arc.top - bounds.bottom + arc.height * ridgeBase / imageHeight,
      };
    },
    draw(progress: number, fromHero: boolean) {
      const open = Math.min(progress / .18, 1);
      const steadyHeight = height * (.12 - .076 * progress) * imageHeight / ridgeDepth;
      const initialHeight = fromHero ? opening.height : steadyHeight;
      const initialBaseline = fromHero ? opening.baseline : height * .12;
      const x = fromHero ? lerp(opening.x, 0, open) : 0;
      const span = fromHero ? lerp(opening.width, width, open) : width;
      const rise = height * (1 - progress);
      const baseline = rise + lerp(initialBaseline, 0, open) - 3 * progress;
      const artHeight = lerp(initialHeight, steadyHeight, open);
      const top = baseline - artHeight * ridgeBase / imageHeight;
      const y = (index: number) => (top + artHeight * ridge[index] / imageHeight).toFixed(2);
      const last = ridge.length - 1;
      const trace = ridge.map((_, index) => `L${(x + span * index / last).toFixed(2)} ${y(index)}`).join("");
      const boundary = `M0 ${y(0)}${trace}L${width} ${y(last)}`;
      mask.setAttribute("d", `${boundary}V${height + 4}H0Z`);
      edge.setAttribute("d", boundary);
      edge.setAttribute("opacity", String(fromHero ? open : 1));
      for (const [name, value] of Object.entries({ x, y: top, width: span, height: artHeight })) {
        art.setAttribute(name, String(value));
      }
    },
  };
}

export function HomeCurve() {
  return <svg className="home-curve" aria-hidden="true">
    <defs>
      <clipPath id="home-curtain-mask" clipPathUnits="userSpaceOnUse">
        <path data-curve-mask />
      </clipPath>
      <linearGradient id="home-curtain-gold">
        <stop stopColor="#cda365" stopOpacity=".4" />
        <stop offset=".28" stopColor="#e4bc81" stopOpacity=".8" />
        <stop offset=".63" stopColor="#ffe4ae" stopOpacity=".78" />
        <stop offset="1" stopColor="#d7ad74" stopOpacity=".4" />
      </linearGradient>
    </defs>
    <path data-curve-edge className="home-curve__edge" stroke="url(#home-curtain-gold)" />
    <image className="home-curve__art" data-curve-art href={heroAssets.goldArc} opacity=".91" preserveAspectRatio="none" />
  </svg>;
}
