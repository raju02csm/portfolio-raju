import { Reveal } from "@/components/Reveal";

const projects = [
  {
    cat: "AI Project",
    stack: "Python · NLP · LLM",
    title: "AI Resume Retriever & Job Matcher",
    desc: "An AI-powered system that retrieves resumes based on job role and description, matching candidates to opportunities with intelligent ranking and contextual understanding.",
    href: "https://github.com/Raju6602",
  },
  {
    cat: "Deep Learning",
    stack: "Python · CNN · TensorFlow",
    title: "Green Shield — Potato Leaf Disease Detection",
    desc: "Smart detection of blight disease in potato leaves using Convolutional Neural Networks. Replaces slow, costly manual inspection with fast, accurate automated diagnosis.",
    href: "https://github.com/Raju6602",
  },
  {
    cat: "Generative AI",
    stack: "Streamlit · IBM Watsonx · TTS",
    title: "Echo Verse — AI Audiobook Tool",
    desc: "An AI audiobook system that transforms text into expressive, natural-sounding narrations. Tone-adaptive rewriting via Watsonx Granite LLM and IBM Watson TTS with multiple voices and .mp3 export.",
    href: "https://github.com/Raju6602",
  },
  {
    cat: "Machine Learning",
    stack: "Python · K-Means · Geolocation",
    title: "EDA on Geolocational Data",
    desc: "Uses K-Means clustering on geolocational data to recommend the best accommodation for students based on preferences for amenities, budget, and proximity to a chosen city.",
    href: "https://github.com/Raju6602",
  },
  {
    cat: "Healthcare AI",
    stack: "Python · ML · Classification",
    title: "FetalAI — Fetal Health Prediction",
    desc: "An AI-driven solution for analyzing cardiotocogram (CTG) data to classify fetal health status, helping clinicians make early, data-backed decisions during pregnancy monitoring.",
    href: "https://github.com/Raju6602",
  },
  {
    cat: "Desktop App",
    stack: "Python · Tkinter · SQLite · SMS API",
    title: "D'Grit Gym Management System",
    desc: "A desktop gym management system with QR-based attendance, membership renewals, employee/trainer modules, payment dashboard, and SMS notifications via the Semaphore API.",
    href: "https://github.com/Raju6602",
  },
  {
    cat: "Environmental AI",
    stack: "Python · ML · Time Series",
    title: "EcoForecast — CO Level Prediction",
    desc: "AI-powered forecasting model that predicts carbon monoxide concentration levels using environmental data, enabling proactive air-quality monitoring and alerts.",
    href: "https://github.com/Raju6602",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div>
              <p className="text-xs uppercase tracking-mega text-gold mb-4">Selected Work</p>
              <h2 className="font-display text-5xl md:text-6xl">Featured Projects</h2>
            </div>
            <div className="gold-divider md:self-end" />
          </div>
        </Reveal>

        <div className="space-y-px bg-border">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group block bg-background py-10 px-6 md:px-10 hover:bg-card/50 transition-colors"
              >
                <div className="grid md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-1 font-display text-3xl number-outline">0{i + 1}</div>
                  <div className="md:col-span-3">
                    <p className="text-[10px] uppercase tracking-wider2 text-gold mb-1">{p.cat}</p>
                    <p className="text-xs uppercase tracking-wider2 text-muted-foreground">{p.stack}</p>
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="font-display text-3xl md:text-4xl group-hover:text-gold transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2 font-light">{p.desc}</p>
                  </div>
                  <div className="md:col-span-3 text-right">
                    <span className="inline-flex items-center gap-3 text-xs uppercase tracking-wider2 text-gold">
                      View on GitHub
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
