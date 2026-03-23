import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import ScrollReveal from "./ScrollReveal";
import { Award } from "lucide-react";

const credentials = [
  { name: "Google Data Analytics Professional Certificate", issuer: "Google / Coursera" },
  { name: "Board Infinity – Data Analytics Certification", issuer: "Board Infinity" },
  { name: "Python for Data Science", issuer: "IBM / Coursera" },
  { name: "SQL for Data Science", issuer: "UC Davis / Coursera" },
  { name: "Excel Skills for Business", issuer: "Macquarie University / Coursera" },
];

const CredentialsSection = () => (
  <section id="credentials" className="relative z-10 py-24 px-6">
    <div className="max-w-3xl mx-auto">
      <ScrollReveal direction="up">
        <SectionHeading title="Credentials" subtitle="Certifications" gradient="cyan" />
      </ScrollReveal>
      <div className="space-y-4">
        {credentials.map((c, i) => (
          <ScrollReveal key={c.name} direction="right" delay={i * 0.1}>
            <TiltCard glowColor="cyan" className="!p-4">
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-secondary/10 shrink-0">
                  <Award className="w-4 h-4 text-secondary" />
                </div>
                <div>
                  <h3 className="font-medium text-sm text-foreground">{c.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{c.issuer}</p>
                </div>
              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default CredentialsSection;
