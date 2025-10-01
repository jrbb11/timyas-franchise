import Hero from "../components/Hero";
import About from "../components/About";
import FeatureGrid from "../components/FeatureGrid";
import Steps from "../components/Steps";
import Gallery from "../components/Gallery";
import FAQ from "../components/FAQ";
import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <FeatureGrid />
      <Steps />
      <Gallery />
      <FAQ />
      <ContactForm />
    </>
  );
}

