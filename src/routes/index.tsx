import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "../components/portfolio/Navbar";
import { Hero } from "../components/portfolio/Hero";
import { About } from "../components/portfolio/About";
import { Skills } from "../components/portfolio/Skills";
import { Projects } from "../components/portfolio/Projects";
import { Timeline } from "../components/portfolio/Timeline";
import { Certifications } from "../components/portfolio/Certifications";
import { Contact } from "../components/portfolio/Contact";
import { Footer } from "../components/portfolio/Footer";
import { BackToTop } from "../components/portfolio/BackToTop";
import { Loader } from "../components/portfolio/Loader";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Manikanta Dabbati — Full Stack Developer & AI Engineer" },
      { name: "description", content: "Portfolio of Manikanta Dabbati (Mr. J3) — Full Stack Developer and AI Engineer building intelligent systems and futuristic digital experiences." },
    ],
  }),
});

function Index() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Manikanta Dabbati",
    alternateName: "Mr. J3",
    jobTitle: "Full Stack Developer & AI Engineer",
    email: "mailto:manidabbati7@gmail.com",
    address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
    sameAs: ["https://www.linkedin.com/in/manikanta-dabbati"],
  };
  return (
    <>
      <Loader />
      <Navbar />
      <main className="relative bg-background text-foreground">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
