import { copy, type Text } from "./site";
import type { MediaItem } from "@/components/MediaLightbox";

export type GalleryPhoto = MediaItem & {
  id: string;
  category: Text;
  date?: string;
  placeholder?: boolean;
};

export const galleryPhotos: GalleryPhoto[] = [
  { id: "group", image: "/media/erasmus/group-photo.webp", alt: copy("Photo de groupe du projet Erasmus+ à Berlin", "Group photograph from the Erasmus+ project in Berlin"), caption: copy("Le groupe à Berlin", "The group in Berlin"), category: copy("Berlin", "Berlin") },
  { id: "arrival", image: "/media/erasmus/photo-1.webp", alt: copy("Métro aérien à Berlin", "Elevated train in Berlin"), caption: copy("Découvrir Berlin", "Exploring Berlin"), category: copy("Berlin", "Berlin"), placeholder: true },
  { id: "workshop", image: "/media/erasmus/photo-2.webp", alt: copy("Carnets sur une table de travail", "Notebooks on a workshop table"), caption: copy("Travailler sur le climat", "Working on climate change"), category: copy("Ateliers", "Workshops"), placeholder: true },
  { id: "landscape", image: "/media/erasmus/photo-3.webp", alt: copy("Sentier au bord d’un lac", "Path beside a lake"), caption: copy("Explorer le territoire", "Exploring the area"), category: copy("Climat", "Climate"), placeholder: true },
  { id: "camera", image: "/media/erasmus/photo-4.webp", alt: copy("Appareil photo sur une table", "Camera on a table"), caption: copy("Écrire pour l’image", "Writing for the screen"), category: copy("Storytelling", "Storytelling"), placeholder: true },
  { id: "courtyard", image: "/media/erasmus/photo-5.webp", alt: copy("Cour berlinoise en briques", "Brick courtyard in Berlin"), caption: copy("Repérer les lieux", "Scouting locations"), category: copy("Berlin", "Berlin"), placeholder: true },
  { id: "film", image: "/media/erasmus/photo-6.webp", alt: copy("Silhouettes près d’une caméra", "Silhouettes beside a camera"), caption: copy("Tourner ensemble", "Filming together"), category: copy("Audiovisuel", "Film"), placeholder: true },
];

export const shortFilm: { src: string | null; poster?: string; title: Text } = {
  src: null,
  title: copy("Un court métrage collectif", "A collaborative short film"),
};
