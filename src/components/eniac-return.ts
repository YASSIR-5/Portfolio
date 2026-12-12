import { projects, type ProjectSlug } from "@/content/site";

type HomePosition = { scroll: number; project: ProjectSlug };

export function rememberEniacDeparture() {
  const project = document.querySelector<HTMLElement>("[data-home-panel][data-expanded=true]")?.dataset.homePanel;
  const selection = projects.find(({ slug }) => slug === project)?.slug ?? "eniac";
  const saved: HomePosition = { scroll: window.scrollY, project: selection };
  history.scrollRestoration = "manual";
  history.replaceState({ ...history.state, eniacHomePosition: saved }, "");
}

export function eniacHomePosition(): HomePosition | null {
  const saved = history.state?.eniacHomePosition as HomePosition | undefined;
  return saved && Number.isFinite(saved.scroll) && projects.some(({ slug }) => slug === saved.project) ? saved : null;
}

export function cameFromHome() {
  if (!document.referrer || history.length < 2) return false;
  const previous = new URL(document.referrer);
  return previous.origin === location.origin && previous.pathname === "/";
}

export const eniacTransitionRules = `
  @view-transition { navigation: auto; }
  ::view-transition-group(project-media) { animation-duration: .62s; }
  @media (prefers-reduced-motion: reduce) {
    ::view-transition-group(*) { animation-duration: 0s; }
  }
`;
