import contact from "./public-contact.json";
import { copy, type ProjectSlug, type Text } from "./site";

type HomeProject = {
  slug: ProjectSlug;
  cover: string;
  name: Text;
  subtitle?: Text;
  description: Text;
  keywords?: string;
  focal: readonly [collapsed: string, expanded: string];
};

export const homeMedia = "/media/home";
export const homeDesktop = "(min-width: 981px) and (hover: hover) and (pointer: fine)";

export const homeProjects: readonly HomeProject[] = [
  {
    slug: "eniac",
    cover: "eniac",
    name: copy("ENIAC", "ENIAC"),
    subtitle: copy("AI Desk Robot", "AI Desk Robot"),
    description: copy(
      "Assistant vocal intelligent développé sur Raspberry Pi, avec écran LCD SPI et boîtier conçu en 3D.",
      "An intelligent voice assistant built on Raspberry Pi, featuring an SPI LCD display and a custom-designed 3D enclosure.",
    ),
    keywords: "Raspberry Pi · Python · SPI · 3D Design",
    focal: ["50% 42%", "51% 43%"],
  },
  {
    slug: "bleu",
    cover: "bleu",
    name: copy("BLEU", "BLEU"),
    subtitle: copy("NASA Space Apps Challenge", "NASA Space Apps Challenge"),
    description: copy(
      "Développement en équipe, lors d’un hackathon de 48 heures, d’une application de suivi de la santé des astronautes.",
      "A team-developed astronaut healthcare monitoring application built during a 48-hour hackathon.",
    ),
    keywords: "48h Hackathon · AI · Healthcare",
    focal: ["50% 44%", "51% 41%"],
  },
  {
    slug: "internship",
    cover: "stage",
    name: copy("Stage", "Internship"),
    subtitle: copy("Infrastructure réseau", "Network Infrastructure"),
    description: copy(
      "Conception et simulation d’une infrastructure réseau sécurisée pour un nouveau site d’Akram Info.",
      "Design and simulation of a secure network infrastructure for a new Akram Info site.",
    ),
    keywords: "Cisco · VLAN · DHCP · DNS · ACL",
    focal: ["50% 40%", "50% 46%"],
  },
  {
    slug: "web-development",
    cover: "web",
    name: copy("Développement web", "Web Development"),
    description: copy(
      "Création de deux sites web pour des agences touristiques à Marrakech, présentant leurs services, circuits, activités et coordonnées.",
      "Development of two websites for tourism agencies in Marrakech, presenting their services, tours, activities and contact information.",
    ),
    focal: ["50% 49%", "50% 47%"],
  },
  {
    slug: "erasmus",
    cover: "erasmus",
    name: copy("Erasmus+", "Erasmus+"),
    subtitle: copy("Expérience internationale", "International Experience"),
    description: copy(
      "Deux semaines à Berlin autour du changement climatique, du storytelling et de la collaboration interculturelle.",
      "Two weeks in Berlin exploring climate change, storytelling and intercultural collaboration.",
    ),
    focal: ["50% 44%", "50% 47%"],
  },
];

export const homeContact = {
  ...contact,
  phone: "+33 7 80 53 10 02",
  cv: `${homeMedia}/yassir-ait-ali-cv.pdf`,
};
