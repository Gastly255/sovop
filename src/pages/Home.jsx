import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Programs from "../components/Programs";
import GalleryAndNews from "../components/Gallery&News";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Programs />
      <GalleryAndNews />
      <Footer />
    </>
  );
}