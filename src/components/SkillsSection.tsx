import SectionHeading from "./SectionHeading";
import SkillBar from "./SkillBar";
import ScrollReveal from "./ScrollReveal";

const skills = [
  { name: "Python", level: 88, color: "cyan" as const },
  { name: "SQL", level: 85, color: "cyan" as const },
  { name: "Excel / Google Sheets", level: 90, color: "amber" as const },
  { name: "Power BI", level: 82, color: "amber" as const },
  { name: "Tableau", level: 75, color: "violet" as const },
  { name: "Pandas / NumPy", level: 80, color: "cyan" as const },
  { name: "Data Visualization", level: 85, color: "violet" as const },
  { name: "Statistical Analysis", level: 78, color: "violet" as const },
];

const SkillsSection = () => (
  <section id="skills" className="relative z-10 py-24 px-6">
    <div className="max-w-3xl mx-auto">
      <ScrollReveal direction="up">
        <SectionHeading title="Skills" subtitle="Technical Arsenal" gradient="cyan" />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.2}>
        <div className="grid md:grid-cols-2 gap-x-12">
          {skills.map((s) => (
            <SkillBar key={s.name} name={s.name} level={s.level} color={s.color} />
          ))}
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default SkillsSection;
