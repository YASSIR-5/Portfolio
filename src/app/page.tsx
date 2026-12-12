import { preload } from "react-dom";
import Home from "@/components/Home";
import { heroAssets } from "@/content/hero-assets";

export default function Page() {
  preload(heroAssets.workshop, { as: "image", fetchPriority: "high", imageSrcSet: heroAssets.workshopSrcSet, imageSizes: heroAssets.workshopSizes });
  preload(heroAssets.portrait, { as: "image", fetchPriority: "high", imageSrcSet: heroAssets.portraitSrcSet, imageSizes: heroAssets.portraitSizes });
  preload("/fonts/fredoka.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/satoshi.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <Home />;
}
