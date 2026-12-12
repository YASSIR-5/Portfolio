import ExpandingImageAccordion from "./ExpandingImageAccordion";
import HomeContact from "./HomeContact";
import HomeHero from "./HomeHero";
import HomeScroll from "./HomeScroll";
import { HomeCurve } from "./HomeCurve";
import { eniacTransitionRules } from "./eniac-return";
import "./home-sections.css";

export default function Home() {
  return <main className="home-page" id="main">
    <style>{eniacTransitionRules}</style>
    <div className="home-stage">
      <div className="home-scene" data-home-scene="hero">
        <HomeHero />
      </div>
      <div className="home-scene" data-home-scene="projects" id="projects" tabIndex={-1}>
        <ExpandingImageAccordion />
      </div>
      <div className="home-scene" data-home-scene="contact" id="contact" tabIndex={-1}>
        <HomeContact />
      </div>
      <HomeCurve />
    </div>
    <HomeScroll />
  </main>;
}
