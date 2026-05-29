import { useState } from "react";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-32 px-6 bg-card/30 border-t border-border">
      <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-16">
        <Reveal>
          <div>
            <p className="text-xs uppercase tracking-mega text-gold mb-4">Get In Touch</p>
            <h2 className="font-display text-5xl md:text-6xl mb-6 leading-tight">
              Let's build
              <br />
              <span className="italic text-muted-foreground">something great.</span>
            </h2>
            <div className="gold-divider mb-10" />

            <div className="space-y-8">
              <ContactItem k="Email" v="rajubonkuri61@gmail.com" href="mailto:rajubonkuri61@gmail.com" />
              <ContactItem k="Phone" v="+91 79817 96568" href="tel:+917981796568" />
              <ContactItem k="LinkedIn" v="raju-bonkuri" href="https://linkedin.com/in/raju-bonkuri-3702582a6" />
              <ContactItem k="GitHub" v="@Raju6602" href="https://github.com/Raju6602" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 4000);
              (e.target as HTMLFormElement).reset();
            }}
            className="space-y-6 border border-border bg-background p-8 md:p-10"
          >
            <Field name="name" label="Full Name" />
            <Field name="email" label="Email Address" type="email" />
            <Field name="subject" label="Subject" />
            <div>
              <label className="text-[10px] uppercase tracking-wider2 text-muted-foreground">Your Message</label>
              <textarea
                required
                rows={4}
                className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 text-sm transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="group inline-flex items-center gap-3 border border-gold px-8 py-3 text-xs uppercase tracking-wider2 text-gold hover:bg-gold hover:text-primary-foreground transition-all duration-500"
            >
              Send Me Message
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
            {sent && (
              <p className="text-xs text-gold uppercase tracking-wider2">
                ✓ Thanks — I'll get back to you soon.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ name, label, type = "text" }: { name: string; label: string; type?: string }) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-wider2 text-muted-foreground">{label}</label>
      <input
        required
        type={type}
        name={name}
        className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 text-sm transition-colors"
      />
    </div>
  );
}

function ContactItem({ k, v, href }: { k: string; v: string; href?: string }) {
  const Comp: React.ElementType = href ? "a" : "div";
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider2 text-gold mb-2">{k}</div>
      <Comp
        {...(href ? { href, target: "_blank", rel: "noreferrer" } : {})}
        className="font-display text-2xl hover:text-gold transition-colors break-words"
      >
        {v}
      </Comp>
    </div>
  );
}
