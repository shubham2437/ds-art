import IconSprite from "@/components/IconSprite";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Journey from "@/components/Journey";
import Process from "@/components/Process";
import Work from "@/components/Work";
import About from "@/components/About";
import Contact from "@/components/Contact";
import DeckBehaviour from "@/components/DeckBehaviour";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <IconSprite />
      <Header />
      <main className="deck" id="deck">
        <Hero />
        <Services />
        <Journey />
        <Process />
        <Work />
        <About />
        <Contact />
      </main>
      <div className="deck-footer"><Footer /></div>
      <div className="deck-progress" id="deckProgress"></div>
      <nav className="deck-dots" id="deckDots" aria-label="Sections"></nav>
      <WhatsAppFloat />
      <DeckBehaviour />
    </>
  );
}
