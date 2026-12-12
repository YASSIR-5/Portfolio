"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Github, Linkedin, Mail, X } from "lucide-react";
import { copy, projects, ui, type Language } from "@/content/site";
import contact from "@/content/public-contact.json";
import { hasProjectShowcase } from "./project-return";

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
}>({ language: "fr", setLanguage: () => {} });

export const useLanguage = () => useContext(LanguageContext);

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return <div className="language-control" aria-label="Langue / Language">
    <button lang="fr" aria-label="Français" aria-pressed={language === "fr"} onClick={() => setLanguage("fr")}>FR</button>
    <span aria-hidden="true">/</span>
    <button lang="en" aria-label="English" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
  </div>;
}

export function Header() {
  const { language } = useLanguage();
  const pathname = usePathname();
  return <header className="site-header frame">
    <Link href="/" className="wordmark" aria-label="Yassir Ait Ali">
      <span className="wordmark-icon" aria-hidden="true">Y<span>.</span></span>
      <span>Yassir Ait Ali</span>
    </Link>
    {pathname !== "/" && <Link href="/" className="project-index small-label">{ui.return[language]}</Link>}
    <div className="header-controls">
      <a href="#contact">{ui.contact[language]}</a>
      <ContactControls compact />
      <LanguageSwitcher />
    </div>
  </header>;
}

export function ContactControls({ compact = false }: { compact?: boolean }) {
  const { language } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const cvUrl: string | null = contact.cv;
  return <>
    {compact
      ? <button className="link-button" onClick={() => dialog.current?.showModal()}>CV</button>
      : <div className="contact-links">
        <a href={`mailto:${contact.email}`}><Mail size={18} /> {ui.email[language]}</a>
        <a href={contact.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
        <button className="chip" onClick={() => dialog.current?.showModal()}>CV</button>
      </div>}
    <dialog ref={dialog} className="cv-dialog" aria-label={cvUrl ? "CV" : ui.cvPending[language]} onClick={(event) => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }}>
      <div className="dialog-content">
        <button className="icon-button dialog-close" aria-label={ui.close[language]} onClick={() => dialog.current?.close()}><X size={20} /></button>
        <h2>{cvUrl ? "CV" : ui.cvPending[language]}</h2>
        <p>{ui.disciplines[language]} · {ui.availability[language]}</p>
        {cvUrl
          ? <a href={cvUrl} className="button primary" download>{copy("Télécharger", "Download")[language]}</a>
          : <a className="button primary" href={`mailto:${contact.email}`}>{ui.cvNote[language]}</a>}
      </div>
    </dialog>
  </>;
}

export function Footer() {
  const { language } = useLanguage();
  return <footer className="site-footer" id="contact">
    <div className="frame footer-inner">
      <div className="footer-title">
        <img src="/media/personal/portrait.webp" alt="Yassir Ait Ali" width="72" height="96" loading="lazy" />
        <div>
          <div className="small-label">{ui.contact[language]}</div>
          <h2>Yassir Ait Ali</h2>
          <p>{ui.disciplines[language]}</p>
        </div>
      </div>
      <div>
        <p className="footer-availability"><span className="status-dot" />{ui.availability[language]}</p>
        <ContactControls />
      </div>
    </div>
  </footer>;
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>("fr");
  const pathname = usePathname();
  const project = pathname.split("/")[1];
  const showProjectChrome = pathname !== "/" && !hasProjectShowcase(project);
  const setLanguage = (value: Language) => {
    const applyLanguage = () => {
      updateLanguage(value);
      localStorage.setItem("portfolio-language", value);
    };
    if (pathname === "/" && document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(() => flushSync(applyLanguage));
    } else {
      applyLanguage();
    }
  };
  useEffect(() => {
    const saved = localStorage.getItem("portfolio-language");
    if (saved === "en") updateLanguage("en");
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    const entry = projects.find(({ slug }) => pathname?.split("/")[1] === slug);
    if (entry) {
      const name = "nameEn" in entry && language === "en" ? entry.nameEn : entry.name;
      document.title = `${name} · ${entry.title[language]} · Yassir Ait Ali`;
    } else document.title = `Yassir Ait Ali · ${ui.identity[language]}`;
  }, [language, pathname]);

  return <LanguageContext.Provider value={{ language, setLanguage }}>
    <a className="skip-link" href="#main">{copy("Aller au contenu", "Skip to content")[language]}</a>
    {showProjectChrome && <Header />}
    {children}
    {showProjectChrome && <Footer />}
  </LanguageContext.Provider>;
}
