import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import About from "../components/home/About";
import Departments from "../components/home/Departments";
import NewsEvents from "../components/home/NewsEvents";
import Gallery from "../components/home/Gallery";
import AdmissionBanner from "../components/home/AdmissionBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Departments />
      <NewsEvents />
      <Gallery />
      <AdmissionBanner />
    </>
  );
}
