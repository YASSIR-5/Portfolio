"use client";

import type { MouseEvent, ReactNode } from "react";
import type { ProjectSlug } from "@/content/site";
import { hasProjectShowcase, rememberProjectDeparture } from "./project-return";

export function ProjectTransition({ slug, children, ...props }: {
  slug: ProjectSlug;
  children: ReactNode;
  className?: string;
  onFocus?: () => void;
  onPointerEnter?: () => void;
  "aria-label"?: string;
}) {
  function remember(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    sessionStorage.setItem("portfolio-active-project", slug);
    if (hasProjectShowcase(slug) && location.pathname === "/") rememberProjectDeparture(slug);
  }

  return <a href={`/${slug}/`} {...props} onClick={remember}>{children}</a>;
}
