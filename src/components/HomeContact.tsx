"use client";

import { ArrowUpRight, ArrowUp } from "lucide-react";
import { homeContact, homeMedia } from "@/content/home";
import { copy } from "@/content/site";
import { HomeCurve } from "./HomeCurve";
import { useLanguage } from "./SiteShell";

const contactLinks = [
  { title: copy("Email", "Email"), text: copy(homeContact.email, homeContact.email), href: `mailto:${homeContact.email}` },
  { title: copy("Téléphone", "Phone"), text: copy(homeContact.phone, homeContact.phone), href: `tel:${homeContact.phone.replaceAll(" ", "")}` },
  { title: copy("LinkedIn", "LinkedIn"), text: copy("yassir-aitali", "yassir-aitali"), href: homeContact.linkedin, external: true },
  { title: copy("GitHub", "GitHub"), text: copy("YASSIR-5", "YASSIR-5"), href: homeContact.github, external: true },
  { title: copy("CV", "CV"), text: copy("Ouvrir le PDF", "Open PDF"), href: homeContact.cv, external: true },
];

export default function HomeContact() {
  const { language } = useLanguage();

  return <section className="home-contact" id="contact" aria-labelledby="home-contact-title" tabIndex={-1}>
    <div className="home-contact__backdrop" aria-hidden="true">
      <img className="home-contact__image" src={`${homeMedia}/contact.webp`} alt="" width={2560} height={1440}
        loading="lazy" decoding="async" />
    </div>
    <HomeCurve section="contact" />
    <div className="home-contact__content">
      <h2 className="home-scene-heading" id="home-contact-title">
        <span data-scene-heading>Contact<span>.</span></span>
      </h2>
      <p className="home-contact__greeting">
        {copy("Au plaisir d’échanger avec vous.", "I look forward to hearing from you.")[language]}
      </p>
      <dl className="home-contact__details">
        {contactLinks.map(({ title, text, href, external }) =>
          <div className="home-contact__row" key={href}>
            <dt>{title[language]}</dt>
            <dd>
              <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                <span>{text[language]}</span><ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.5} />
              </a>
            </dd>
          </div>,
        )}
      </dl>
    </div>
    <div className="home-contact__signoff">
      <small>© Yassir Ait Ali</small>
      <a href="#main">
        {copy("Retour en haut", "Return to top")[language]}<ArrowUp aria-hidden="true" size={16} strokeWidth={1.5} />
      </a>
    </div>
  </section>;
}
