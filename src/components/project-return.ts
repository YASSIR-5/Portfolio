import { projects, type ProjectSlug } from "@/content/site";

type HomePosition = { scroll: number; project: ProjectSlug };

const showcaseProjects = new Set<string>(["eniac", "bleu", "internship", "web-development", "erasmus"]);

export function hasProjectShowcase(slug: string) {
  return showcaseProjects.has(slug);
}

export function rememberProjectDeparture(slug: ProjectSlug) {
  const project = document.querySelector<HTMLElement>("[data-home-panel][data-expanded=true]")?.dataset.homePanel;
  const selection = projects.find(({ slug }) => slug === project)?.slug ?? slug;
  const saved: HomePosition = { scroll: window.scrollY, project: selection };
  history.scrollRestoration = "manual";
  history.replaceState({ ...history.state, portfolioHomePosition: saved }, "");
}

export function projectHomePosition(): HomePosition | null {
  const saved = (history.state?.portfolioHomePosition ?? history.state?.eniacHomePosition) as HomePosition | undefined;
  return saved && Number.isFinite(saved.scroll) && projects.some(({ slug }) => slug === saved.project) ? saved : null;
}

export function cameFromHome() {
  if (!document.referrer || history.length < 2) return false;
  const previous = new URL(document.referrer);
  return previous.origin === location.origin && previous.pathname === "/";
}

export const projectTransitionRules = `
  @view-transition { navigation: auto; }
  ::view-transition-group(project-media) { animation-duration: .62s; }
  @media (prefers-reduced-motion: reduce) {
    ::view-transition-group(*) { animation-duration: 0s; }
  }
`;
