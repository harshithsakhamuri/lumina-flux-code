import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import ScrollReveal from "./ScrollReveal";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Data Analyst Intern",
    company: "Industry Training Program",
    period: "2024",
    points: [
      "Analyzed large datasets using Python and SQL to derive actionable insights",
      "Built interactive dashboards in Power BI for stakeholder reporting",
      "Automated data cleaning pipelines reducing processing time by 40%",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="relative z-10 py-24 px-6">
    <div className="max-w-3xl mx-auto">
      <ScrollReveal direction="up">
        <SectionHeading title="Experience" subtitle="Industry Training" gradient="amber" />
      </ScrollReveal>
      <div className="space-y-6">
        {experiences.map((exp, i) => (
          <ScrollReveal key={exp.role} direction="left" delay={i * 0.15}>
            <TiltCard glowColor="amber">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 mt-1">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-3">
                    <h3 className="font-semibold text-lg text-foreground">{exp.role}</h3>
                    <span className="text-xs font-mono-code text-muted-foreground">{exp.period}</span>
                  </div>
                  <p className="text-sm text-primary/80 mb-3">{exp.company}</p>
                  <ul className="space-y-2">
                    {exp.points.map((p, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
