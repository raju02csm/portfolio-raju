import { Reveal } from "@/components/Reveal";

const items = [
  {
    place: "Wipro · Mar 2025 – May 2025",
    title: "AI / ML Virtual Internship",
    desc: "Focused on the development and evaluation of machine learning models. Applied supervised learning techniques in Python for real-world problem-solving and performed data preprocessing, model training and validation to enhance predictive accuracy.",
  },
  {
    place: "TKR College of Engineering · 2023 – 2027",
    title: "B.Tech — CSE (AI &amp; ML)",
    desc: "Currently pursuing my undergraduate degree with a CGPA of 8.33, specializing in Artificial Intelligence and Machine Learning.",
  },
  {
    place: "Govt Polytechnic Gadwal · 2024",
    title: "Diploma — 91.9%",
    desc: "Graduated with distinction, building strong technical foundations in computer science and engineering principles.",
  },
  {
    place: "Z P High School · 2021",
    title: "SSC — CGPA 10",
    desc: "Achieved a perfect academic record with a 10 CGPA in Secondary School Certificate.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center mb-20">
            <p className="text-xs uppercase tracking-mega text-gold mb-4">Journey</p>
            <h2 className="font-display text-5xl md:text-6xl">Experience &amp; Education</h2>
            <div className="gold-divider mx-auto mt-6" />
          </div>
        </Reveal>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent hidden md:block" />
          <div className="space-y-12 md:space-y-24">
            {items.map((it, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal key={it.title} delay={i * 80}>
                  <div className={`md:grid md:grid-cols-2 md:gap-16 items-center ${left ? "" : "md:[&>*:first-child]:order-2"}`}>
                    <div className={`${left ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                      <p className="text-xs uppercase tracking-wider2 text-gold mb-3">{it.place}</p>
                      <h3
                        className="font-display text-2xl md:text-3xl leading-tight mb-3"
                        dangerouslySetInnerHTML={{ __html: it.title }}
                      />
                      <p className="text-sm text-muted-foreground font-light leading-relaxed">{it.desc}</p>
                    </div>
                    <div className="hidden md:block relative">
                      <div className={`absolute top-1/2 -translate-y-1/2 ${left ? "-left-2" : "-right-2"} w-4 h-4 rounded-full bg-gold shadow-[0_0_20px_var(--primary)]`} />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
