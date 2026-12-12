import ExpandingImageAccordion from "./ExpandingImageAccordion";
import HomeContact from "./HomeContact";
import HomeHero from "./HomeHero";
import HomeScroll from "./HomeScroll";
import "./home-sections.css";

export default function Home() {
  return <main className="home-page" id="main">
    <HomeHero />
    <div className="home-scene" id="projects" tabIndex={-1}>
      <ExpandingImageAccordion />
    </div>
    <div className="home-scene" id="contact" tabIndex={-1}>
      <HomeContact />
    </div>
    <HomeScroll />
  </main>;
}
