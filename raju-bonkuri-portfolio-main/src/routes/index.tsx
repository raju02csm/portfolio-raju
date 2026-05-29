import { createFileRoute } from "@tanstack/react-router";
import { Preloader } from "@/components/Preloader";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Certifications } from "@/components/sections/Certifications";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Raju Bonkuri — Software Engineer Portfolio" },
      { name: "description", content: "Portfolio of Raju Bonkuri, a Software Engineer and B.Tech CSE (AI/ML) student building intelligent solutions with Python, ML and Generative AI." },
      { property: "og:title", content: "Raju Bonkuri — Software Engineer Portfolio" },
      { property: "og:description", content: "AI/ML engineer building intelligent solutions with Python, Machine Learning and Generative AI." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Experience />
        <Certifications />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
