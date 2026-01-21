import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import QueEsRitual from "@/components/home/QueEsRitual";
import ComoFunciona from "@/components/home/ComoFunciona";
import ExperienciaDestacada from "@/components/home/ExperienciaDestacada";
import ListadoExperiencias from "@/components/home/ListadoExperiencias";
import Footer from "@/components/home/Footer";
import dynamic from "next/dynamic";
const RitualAttributesSection = dynamic(() => import("@/components/home/RitualAttributesSection"), { ssr: false });
const CtaSection = dynamic(() => import("@/components/home/CtaSection"), { ssr: false });

export default function Home() {
  return (
    <>
      <main>
        <Header />
        <Hero />
        <QueEsRitual />
        <ExperienciaDestacada />
        <ListadoExperiencias />
        <ComoFunciona />
        <RitualAttributesSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
