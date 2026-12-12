import ExpandingImageAccordion from "./ExpandingImageAccordion";
import HomeHero from "./HomeHero";

export default function Home() {
  return <main className="home-page" id="main">
    <HomeHero />
    <div className="home-project-curtain" id="projects" tabIndex={-1}>
      <div className="frame"><ExpandingImageAccordion /></div>
    </div>
  </main>;
}
