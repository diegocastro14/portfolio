import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import FeaturedIn from "@/components/FeaturedIn";
import Servicos from "@/components/Servicos";
import Projetos from "@/components/Projetos";
import Sobre from "@/components/Sobre";
import Timeline from "@/components/Timeline";
import Depoimentos from "@/components/Depoimentos";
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
        <Servicos />
        <Projetos />
        <Sobre />
        <Timeline />
        <Depoimentos />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
