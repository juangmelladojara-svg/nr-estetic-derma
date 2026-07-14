import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Servicios from "@/components/Servicios";
import Valores from "@/components/Valores";
import CtaUbicacion from "@/components/CtaUbicacion";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicios />
        <Valores />
        <CtaUbicacion />
      </main>
      <Footer />
    </>
  );
}
