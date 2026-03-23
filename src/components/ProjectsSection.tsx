import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import { BarChart3, Database, LineChart, PieChart } from "lucide-react";

const projects = [
  {
    title: "Sales Analytics Dashboard",
    desc: "End-to-end Power BI dashboard analyzing revenue trends, regional performance, and customer segmentation across 50K+ records.",
    tags: ["Power BI", "DAX", "SQL"],
    icon: BarChart3,
    glow: "cyan" as const,
  },
  {
    title: "Customer Churn Prediction",
    desc: "Machine learning pipeline using Python to predict customer churn with 87% accuracy, featuring EDA and feature engineering.",
    tags: ["Python", "Scikit-learn", "Pandas"],
    icon: LineChart,
    glow: "violet" as const,
  },
  {
    title: "COVID-19 Data Exploration",
    desc: "SQL-driven analysis of global COVID-19 datasets, exploring infection rates, vaccination progress, and mortality trends.",
    tags: ["SQL", "Excel", "Tableau"],
    icon: Database,
    glow: "amber" as const,
  },
  {
    title: "HR Attrition Analysis",
    desc: "Comprehensive analysis of employee attrition factors using Python and visualization libraries, providing retention strategies.",
    tags: ["Python", "Matplotlib", "Seaborn"],
    icon: PieChart,
    glow: "cyan" as const,
  },
];

const ProjectsSection = () => (
  <section id="projects" className="relative z-10 py-24 px-6">
    <div className="max-w-5xl mx-auto">
      <SectionHeading title="Projects" subtitle="Data Portfolio" gradient="violet" />
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <TiltCard key={p.title} glowColor={p.glow}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-muted">
                <p.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">{p.title}</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{p.desc}</p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono-code px-2.5 py-1 rounded-full bg-muted text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
