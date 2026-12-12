import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteShell from "@/components/SiteShell";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Yassir Ait Ali · Portfolio d’ingénierie", template: "%s · Yassir Ait Ali" },
  description: "Projets de Yassir Ait Ali, étudiant en électronique et réseaux. Systèmes embarqués et automatisation industrielle.",
  icons: { icon: "/mark.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="fr"><body><SiteShell>{children}</SiteShell></body></html>;
}
