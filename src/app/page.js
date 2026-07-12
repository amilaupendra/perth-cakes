import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuGrid from "@/components/MenuGrid";
import Gallery from "@/components/Gallery";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import ServiceArea from "@/components/ServiceArea";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col gap-16 md:gap-24 overflow-hidden">
        <Hero />
        <About />
        <MenuGrid />
        <Gallery />
        <HowItWorks />
        <Testimonials />
        <ServiceArea />
        <FaqAccordion />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
