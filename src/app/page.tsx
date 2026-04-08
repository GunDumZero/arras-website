import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Services from "@/components/Services";
import RoadAssistance from "@/components/RoadAssistance";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Products />
      <Services />
      <RoadAssistance />
      <About />
      <Contact />
      <Footer />
      <ChatWidget />
    </main>
  );
}
