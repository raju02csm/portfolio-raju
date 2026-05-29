import heroBg from "@/assets/hero-bg.jpg";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <p className="text-xs uppercase tracking-mega text-gold mb-6 animate-fade-in">
          Software Engineer · Portfolio
        </p>
        <h1 className="font-display text-7xl md:text-9xl leading-none mb-6">
          <span className="block italic font-light text-muted-foreground">I'm</span>
          <span className="block gold-gradient-text">Raju Bonkuri</span>
        </h1>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 font-light">
          B.Tech CSE (AI &amp; ML) student crafting intelligent solutions with
          <span className="text-gold"> Python</span>,
          <span className="text-gold"> Machine Learning</span> &amp;
          <span className="text-gold"> Generative AI</span>.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:rajubonkuri61@gmail.com"
            className="group relative inline-flex items-center gap-3 border border-gold px-8 py-3 text-xs uppercase tracking-wider2 text-gold hover:bg-gold hover:text-primary-foreground transition-all duration-500"
          >
            <span>Hire Me</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-3 px-8 py-3 text-xs uppercase tracking-wider2 text-muted-foreground hover:text-gold transition-colors"
          >
            View Projects
          </a>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto border-t border-border pt-8">
          <Stat n="3+" l="AI Projects" />
          <Stat n="8.33" l="B.Tech CGPA" />
          <Stat n="91.9%" l="Diploma" />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-[10px] uppercase tracking-wider2">Scroll</span>
        <div className="h-10 w-px bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-4xl md:text-5xl text-gold">{n}</div>
      <div className="text-[10px] uppercase tracking-wider2 text-muted-foreground mt-2">{l}</div>
    </div>
  );
}
