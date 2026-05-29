import { Reveal } from "@/components/Reveal";

const certs = [
  { title: "Introduction to Generative AI", org: "Google", desc: "Foundational understanding of generative AI concepts, large language models and their real-world applications." },
  { title: "Python Fundamentals", org: "Wipro", desc: "Core Python programming including data structures, OOP and standard library usage for solving practical problems." },
  { title: "Agentforce Specialist", org: "Salesforce", desc: "Specialized training in building AI-powered agents on the Salesforce Agentforce platform." },
  { title: "Introduction to Prompt Engineering with GitHub Copilot", org: "Simplilearn × Microsoft", desc: "Hands-on training in crafting effective prompts and leveraging GitHub Copilot for AI-assisted software development." },
  { title: "Software Engineering Job Simulation", org: "JPMorgan Chase & Co. (Forage)", desc: "Practical tasks in project setup, Kafka integration, H2 database, and REST API development for a financial services platform." },
  { title: "Software Engineer Certification", org: "HackerRank", desc: "Role-based certification validating problem-solving, data structures, and full-stack engineering proficiency." },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-32 px-6 bg-card/30 border-y border-border">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center mb-20">
            <p className="text-xs uppercase tracking-mega text-gold mb-4">Recognition</p>
            <h2 className="font-display text-5xl md:text-6xl">Certifications</h2>
            <div className="gold-divider mx-auto mt-6" />
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <article className="group h-full border border-border bg-background p-8 card-hover">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 border border-gold flex items-center justify-center text-gold">
                    ★
                  </div>
                  <span className="text-[10px] uppercase tracking-wider2 text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display text-xl mb-2 group-hover:text-gold transition-colors">{c.title}</h3>
                <p className="text-xs uppercase tracking-wider2 text-gold mb-4">{c.org}</p>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">{c.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
