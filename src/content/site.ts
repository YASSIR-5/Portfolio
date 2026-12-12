export type Language = "fr" | "en";
export const copy = (fr: string, en: string) => ({ fr, en });
export type Text = ReturnType<typeof copy>;

export const projects = [
  {
    slug: "eniac", name: "ENIAC", title: copy("Robot assistant vocal intelligent", "Intelligent voice assistant robot"),
    tags: copy("Robotique · systèmes embarqués", "Robotics · embedded systems"),
    image: "/media/eniac/hero.webp", alt: copy("Rendu CAO du boîtier ENIAC assemblé", "CAD render of the assembled ENIAC enclosure"),
    theme: "eniac",
  },
  {
    slug: "bleu", name: "BLEU", title: copy("IA pour la santé des astronautes", "AI for astronaut health"),
    tags: copy("Hackathon · IA appliquée", "Hackathon · applied AI"),
    image: "/media/bleu/dashboard-small.webp", alt: copy("Interface du prototype BLEU", "Actual BLEU prototype interface"),
    theme: "bleu",
  },
  {
    slug: "internship", name: "Stage", nameEn: "Internship", title: copy("Infrastructure réseau", "Network infrastructure"),
    tags: copy("Cisco Packet Tracer · segmentation", "Cisco Packet Tracer · segmentation"),
    image: "/media/internship/topology.webp", alt: copy("Topologie Cisco Packet Tracer du rapport", "Cisco Packet Tracer topology from the final report"),
    theme: "internship",
  },
  {
    slug: "web-development", name: "Développement web", nameEn: "Web development", title: copy("Projets freelance", "Freelance projects"),
    tags: copy("Maquettes provisoires", "Placeholder layouts"),
    image: null, alt: copy("", ""), theme: "web",
  },
  {
    slug: "erasmus", name: "Erasmus+", title: copy("Collaboration internationale", "International collaboration"),
    tags: copy("Berlin · ateliers et court métrage", "Berlin · workshops and short film"),
    image: "/media/erasmus/photo-1.webp", alt: copy("Photographie illustrative de Berlin", "Illustrative photograph of Berlin"),
    theme: "erasmus",
  },
] as const;

export type Project = (typeof projects)[number];
export type ProjectSlug = Project["slug"];

export const ui = {
  identity: copy("Portfolio d’ingénierie", "Engineering portfolio"),
  availability: copy("Alternance · septembre 2027", "Apprenticeship · September 2027"),
  disciplines: copy("Systèmes embarqués et automatisation industrielle", "Embedded systems and industrial automation"),
  intro: copy(
    "Étudiant en BTS CIEL, spécialité électronique et réseaux, j’aime comprendre comment les systèmes fonctionnent, puis mettre mes idées à l’épreuve, de la robotique à l’intelligence artificielle.",
    "I study electronics and networking and enjoy finding out how systems work, then putting my ideas to the test, from robotics to artificial intelligence.",
  ),
  explore: copy("Explorer le projet", "Explore project"),
  projects: copy("Projets", "Projects"),
  return: copy("Retour aux projets", "Back to projects"),
  placeholder: copy("Image illustrative", "Illustrative image"),
  close: copy("Fermer", "Close"),
  previous: copy("Précédent", "Previous"),
  next: copy("Suivant", "Next"),
  email: copy("M’écrire", "Email me"),
  contact: copy("Contact", "Contact"),
  cvPending: copy("CV en cours de mise à jour", "CV update in progress"),
  cvNote: copy("Écrivez-moi pour obtenir une version à jour.", "Email me for a current version."),
};
