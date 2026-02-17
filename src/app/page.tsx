import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import FeaturedIn from "@/components/FeaturedIn";
import Projetos from "@/components/Projetos";
import Sobre from "@/components/Sobre";
import Contato from "@/components/Contato";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <FeaturedIn />
        <Projetos />
        <Sobre />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
