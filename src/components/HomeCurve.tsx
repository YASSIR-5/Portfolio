export const homeCurves = {
  rising: {
    edge: "M0 100 Q500 -79 1000 100",
    clip: "M0 .09 Q.5 -.0711 1 .09 V1 H0 Z",
  },
  resting: {
    edge: "M0 100 Q500 -48 1000 100",
    clip: "M0 .09 Q.5 -.0432 1 .09 V1 H0 Z",
  },
};

export function HomeCurve({ section }: { section: "projects" | "contact" }) {
  const clip = `${section}-curve`;
  const gold = `${section}-gold`;
  return <svg className="home-curve" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <clipPath id={clip} clipPathUnits="objectBoundingBox">
        <path data-curve-mask d={homeCurves.resting.clip} />
      </clipPath>
      <linearGradient id={gold}>
        <stop stopColor="#d0a76a" stopOpacity=".17" />
        <stop offset=".23" stopColor="#d7ae77" stopOpacity=".7" />
        <stop offset=".49" stopColor="#f3d9ac" />
        <stop offset=".64" stopColor="#ffe8b7" />
        <stop offset=".81" stopColor="#e0b576" stopOpacity=".57" />
        <stop offset="1" stopColor="#b08b5f" stopOpacity=".13" />
      </linearGradient>
    </defs>
    <path data-curve-edge className="home-curve__edge" d={homeCurves.resting.edge} stroke={`url(#${gold})`} />
  </svg>;
}
