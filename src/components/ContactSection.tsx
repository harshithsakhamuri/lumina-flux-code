import { Mail, Linkedin, Github } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const ContactSection = () => (
  <section id="contact" className="relative z-10 py-24 px-6">
    <div className="max-w-md mx-auto text-center">
      <ScrollReveal direction="up">
        <p className="font-mono-code text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
          Get In Touch
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient-amber">
          Let's Connect
        </h2>
        <p className="text-sm text-muted-foreground mb-10 leading-relaxed">
          Open to data analyst roles, freelance projects, and collaboration opportunities.
        </p>
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.2}>
        <div className="flex justify-center gap-6">
          <a
            href="mailto:harshithsakhamuri@gmail.com?subject=Opportunity: Data Analyst Role"
            className="p-3 rounded-lg neon-border-amber transition-all hover:scale-110 hover:shadow-[0_0_25px_hsl(38_100%_50%/0.3)]"
            aria-label="Email"
          >
            <Mail className="w-5 h-5 text-primary" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg neon-border-cyan transition-all hover:scale-110 hover:shadow-[0_0_25px_hsl(188_100%_50%/0.3)]"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5 text-secondary" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg neon-border-violet transition-all hover:scale-110 hover:shadow-[0_0_25px_hsl(270_80%_60%/0.3)]"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5 text-accent" />
          </a>
        </div>
      </ScrollReveal>
      <p className="mt-16 text-xs text-muted-foreground/40 font-mono-code">
        © 2024 Harshith Sakhamuri. Crafted with precision.
      </p>
    </div>
  </section>
);

export default ContactSection;
