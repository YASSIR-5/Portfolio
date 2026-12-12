import { copy, type Text } from "./site";

export type WebsiteProject = {
  id: string;
  title: Text;
  description: Text;
  desktop?: string;
  mobile?: string;
  stack?: string[];
  contribution?: Text;
  url?: string;
  placeholder?: boolean;
  variant: number;
};

export const websiteProjects: WebsiteProject[] = [
  { id: "showcase", title: copy("Maquette vitrine", "Showcase layout"), description: copy("Emplacement pour un futur projet client. Le cadre accueillera des captures, la pile technique et le rôle sur le projet.", "Space for a future client project. The entry will show screenshots, the technology stack, and the project contribution."), placeholder: true, variant: 0 },
  { id: "editorial", title: copy("Maquette éditoriale", "Editorial layout"), description: copy("Exemple de mise en page pour présenter un site et sa version mobile.", "A sample layout for presenting a website and its mobile view."), placeholder: true, variant: 1 },
  { id: "service", title: copy("Maquette de service", "Service layout"), description: copy("Emplacement réservé à une étude de cas et à son lien externe.", "Space reserved for a case study and its external link."), placeholder: true, variant: 2 },
];
