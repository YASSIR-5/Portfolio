import ExpandingImageAccordion from "./ExpandingImageAccordion";
import HomeContact from "./HomeContact";
import HomeHero from "./HomeHero";
import HomeScroll from "./HomeScroll";
import "./home-sections.css";

export default function Home() {
  return <main className="home-page" id="main">
    <HomeHero />
    <ExpandingImageAccordion />
    <HomeContact />
    <HomeScroll />
  </main>;
}
