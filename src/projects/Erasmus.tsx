"use client";

import { useRef } from "react";
import { ShowcaseBack, ShowcaseCue, ShowcaseProjects } from "@/components/ProjectShowcaseNav";
import { projectTransitionRules } from "@/components/project-return";
import { useLanguage } from "@/components/SiteShell";
import { useShowcaseMotion } from "@/components/useShowcaseMotion";
import { galleryPhotos, shortFilm } from "@/content/erasmus";
import { copy } from "@/content/site";
import ErasmusGallery from "./ErasmusGallery";
import "./erasmus.css";

export default function Erasmus() {
  const { language } = useLanguage();
  const route = useRef<HTMLDivElement>(null);
  useShowcaseMotion(route);
  const hasIllustrations = galleryPhotos.some(photo => photo.placeholder);
  return <div className="erasmus-story" ref={route}>
    <style>{projectTransitionRules}</style>
    <ShowcaseBack />
    <section className="erasmus-hero" data-showcase-hero aria-labelledby="erasmus-title">
      <div className="erasmus-hero__art" data-hero-art>
        <img src="/media/home/erasmus/expanded.webp" width={2560} height={1440} fetchPriority="high"
          alt={copy("Photo de groupe prise pendant le projet Erasmus+ à Berlin", "Group photograph taken during the Erasmus+ project in Berlin")[language]} />
      </div>
      <img className="erasmus-hero__logo" src="/media/home/erasmus/logo.svg" alt="Erasmus+" />
      <div className="erasmus-hero__copy">
        <h1 className="erasmus-mask" id="erasmus-title"><span data-masked>Berlin.</span></h1>
        <p className="erasmus-hero__lead erasmus-mask"><span data-masked>{copy("Deux semaines, des cultures différentes, une expérience commune.", "Two weeks, different cultures, one shared experience.")[language]}</span></p>
        <p className="erasmus-mask"><span data-masked>{copy("Dans le cadre d’un projet Erasmus+, j’ai participé à une expérience internationale à Berlin autour du changement climatique, du storytelling et de la collaboration interculturelle.", "As part of an Erasmus+ project, I participated in an international experience in Berlin focused on climate change, storytelling and intercultural collaboration.")[language]}</span></p>
      </div>
      <div className="erasmus-hero__cue" data-hero-cue>
        <ShowcaseCue target="erasmus-experience" label={copy("Découvrir l’expérience", "Explore the experience")} className="erasmus-cue" />
      </div>
    </section>

    <section className="erasmus-experience" id="erasmus-experience" aria-labelledby="erasmus-experience-title" data-reveal-scene>
      <h2 className="erasmus-mask" id="erasmus-experience-title"><span data-masked>{copy("Apprendre autrement.", "Learning differently.")[language]}</span></h2>
      <div className="erasmus-copy">
        <p>{copy("À travers des ateliers, des échanges et des activités collaboratives, nous avons exploré les enjeux du changement climatique et différentes manières de raconter une histoire.", "Through workshops, discussions and collaborative activities, we explored climate change and different ways of telling a story.")[language]}</p>
        <p>{copy("Cette expérience nous a également amenés à travailler ensemble malgré nos différences culturelles et linguistiques.", "The experience also brought us together to collaborate across cultural and linguistic differences.")[language]}</p>
      </div>
    </section>

    <section className="erasmus-gallery" aria-labelledby="erasmus-gallery-title" data-reveal-scene>
      <div className="erasmus-gallery__intro">
        <h2 className="erasmus-mask" id="erasmus-gallery-title"><span data-masked>{copy("La galerie en spirale.", "The spiral gallery.")[language]}</span></h2>
        <p>{(hasIllustrations
          ? copy("La galerie associe la photo de groupe à des illustrations en attendant les autres photos originales.", "The gallery pairs the group photograph with illustrations while the other original photographs are pending.")
          : copy("Défilez pour parcourir les photos. Sélectionnez-en une pour l’agrandir.", "Scroll to explore the photographs. Select one to enlarge it."))[language]}</p>
      </div>
      <ErasmusGallery />
    </section>

    {shortFilm.src && <section className="erasmus-film" aria-labelledby="erasmus-film-title" data-reveal-scene>
      <h2 className="erasmus-mask" id="erasmus-film-title"><span data-masked>{copy("Raconter une histoire ensemble.", "Telling a story together.")[language]}</span></h2>
      <p>{copy("Nous avons mis en commun nos idées et nos façons de raconter une histoire pour réaliser ce court métrage.", "We brought our ideas and approaches to storytelling together to make this short film.")[language]}</p>
      <video src={shortFilm.src} poster={shortFilm.poster} controls playsInline preload="none" aria-label={shortFilm.title[language]} />
    </section>}

    <section className="erasmus-reflection" aria-labelledby="erasmus-reflection-title" data-reveal-scene>
      <figure><img data-photo-drift src="/media/erasmus/group-photo.webp" width={1600} height={1066} loading="lazy"
        alt={copy("Le groupe Erasmus+ lors de l’échange à Berlin", "The Erasmus+ group during the Berlin exchange")[language]} /></figure>
      <div className="erasmus-copy">
        <h2 className="erasmus-mask" id="erasmus-reflection-title"><span data-masked>{copy("Bien plus qu’un voyage.", "More than a journey.")[language]}</span></h2>
        <p>{copy("Cette expérience m’a permis de découvrir de nouvelles perspectives, de travailler dans un environnement international et de développer mes capacités de communication et d’adaptation.", "This experience allowed me to discover new perspectives, work in an international environment and develop my communication and adaptability skills.")[language]}</p>
      </div>
    </section>

    <ShowcaseProjects current="erasmus" />
  </div>;
}
