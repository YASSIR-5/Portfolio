"use client";

import type { MouseEvent, ReactNode } from "react";
import type { ProjectSlug } from "@/content/site";
import { rememberEniacDeparture } from "./eniac-return";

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
    if (slug === "eniac" && location.pathname === "/") rememberEniacDeparture();
  }

  return <a href={`/${slug}/`} {...props} onClick={remember}>{children}</a>;
}
