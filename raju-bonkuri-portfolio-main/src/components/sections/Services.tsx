import { Reveal } from "@/components/Reveal";

const groups = [
  { n: "01", t: "Programming Languages", d: "Python, Java, C — strong fundamentals in problem solving, OOP and structured coding." },
  { n: "02", t: "Databases", d: "MySQL and MongoDB — designing schemas, writing efficient queries, and managing data." },
  { n: "03", t: "Web Development", d: "HTML, CSS and Django — building clean, functional web applications end-to-end." },
  { n: "04", t: "AI & Machine Learning", d: "Supervised learning, model training and evaluation, generative AI and LLM integration." },
];

export function Services() {
  return (
    <section id="services" className="py-32 px-6 bg-card/30 border-y border-border">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center mb-20">
            <p className="text-xs uppercase tracking-mega text-gold mb-4">What I Do</p>
            <h2 className="font-display text-5xl md:text-6xl">Skills &amp; Expertise</h2>
            <div className="gold-divider mx-auto mt-6" />
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {groups.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="group bg-background p-10 h-full card-hover border border-transparent">
                <div className="number-outline text-6xl mb-8">{s.n}</div>
                <h3 className="font-display text-2xl mb-4 group-hover:text-gold transition-colors">{s.t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">{s.d}</p>
                <div className="mt-8 h-px w-0 group-hover:w-full bg-gold transition-all duration-700" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-16 flex flex-wrap justify-center gap-3">
            {["Problem-Solving", "Time Management", "Creativity", "Adaptability", "Emotional Intelligence"].map((s) => (
              <span key={s} className="border border-gold/40 px-4 py-2 text-xs uppercase tracking-wider2 text-muted-foreground hover:text-gold hover:border-gold transition-colors">
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
