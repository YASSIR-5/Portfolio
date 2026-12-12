import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/content/site";
import Eniac from "@/projects/Eniac";
import Bleu from "@/projects/Bleu";
import Internship from "@/projects/Internship";
import Freelance from "@/projects/Freelance";
import Erasmus from "@/projects/Erasmus";

const pages = { eniac: Eniac, bleu: Bleu, internship: Internship, "web-development": Freelance, erasmus: Erasmus };
type PageProps = { params: Promise<{ project: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ project: slug })); }
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { project } = await params;
  const entry = projects.find(({ slug }) => slug === project);
  return entry ? { title: `${entry.name} · ${entry.title.fr}`, description: entry.title.fr } : { title: "Page indisponible" };
}
export default async function ProjectPage({ params }: PageProps) {
  const { project } = await params;
  const entry = projects.find(({ slug }) => slug === project);
  if (!entry) notFound();
  const Page = pages[entry.slug];
  return <main id="main" className={`project-page theme-${entry.theme}`} data-route-slug={entry.slug}><Page /></main>;
}
