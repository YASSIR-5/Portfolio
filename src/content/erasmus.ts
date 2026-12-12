import { copy, type Text } from "./site";
import cameraPhotos from "./erasmus-camera.json";

export type GalleryPhoto = {
  id: string;
  image: string;
  preview?: string;
  width: number;
  height: number;
  alt: Text;
  caption?: Text;
  placeholder?: boolean;
};

export const galleryPhotos: GalleryPhoto[] = cameraPhotos.map(({ id, width, height, alt }) => ({
  id,
  image: `/media/erasmus/camera/${id}.webp`,
  preview: `/media/erasmus/camera/${id}-preview.webp`,
  width,
  height,
  alt,
  caption: alt,
}));

export const shortFilm: { src: string | null; poster?: string; title: Text } = {
  src: null,
  title: copy("Un court métrage collectif", "A collaborative short film"),
};
