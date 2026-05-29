import portrait from "@/assets/akhilesh.jpg";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-4 border border-gold/40 -z-10" />
            <img
              src={portrait}
              alt="Raju Bonkuri"
              width={768}
              height={960}
              loading="lazy"
              className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-6 -right-6 bg-background border border-gold px-6 py-4">
              <div className="font-display text-3xl text-gold">AI/ML</div>
              <div className="text-[10px] uppercase tracking-wider2 text-muted-foreground">Engineer</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div>
            <p className="text-xs uppercase tracking-mega text-gold mb-4">About Me</p>
            <h2 className="font-display text-5xl md:text-6xl mb-6 leading-tight">
              Driven by <span className="italic text-muted-foreground">curiosity</span>,
              <br />
              built on code.
            </h2>
            <div className="gold-divider mb-8" />
            <p className="text-muted-foreground leading-relaxed mb-6 font-light">
              I'm Raju Bonkuri, a motivated and ambitious software engineer pursuing
              B.Tech in Computer Science (AI &amp; ML) at TKR College of Engineering &amp;
              Technology. Eager to embrace challenges, contribute to organizational goals,
              and grow professionally through continuous learning and collaboration —
              committed to leveraging my skills to achieve excellence in fast-paced
              environments.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-10">
              <Info k="Name" v="Raju Bonkuri" />
              <Info k="Email" v="rajubonkuri61@gmail.com" />
              <Info k="Phone" v="+91 79817 96568" />
              <Info k="Degree" v="B.Tech CSE (AI/ML)" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Info({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-l border-gold/40 pl-4">
      <div className="text-[10px] uppercase tracking-wider2 text-muted-foreground">{k}</div>
      <div className="text-sm mt-1 break-words">{v}</div>
    </div>
  );
}
