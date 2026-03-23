import { useState } from "react";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import ScrollReveal from "./ScrollReveal";
import { BarChart3, Database, LineChart, PieChart, ChevronDown, ChevronUp } from "lucide-react";

const projects = [
  {
    title: "Sales Analytics Dashboard",
    desc: "End-to-end Power BI dashboard analyzing revenue trends, regional performance, and customer segmentation across 50K+ records.",
    tags: ["Power BI", "DAX", "SQL"],
    icon: BarChart3,
    glow: "cyan" as const,
    details:
      "This project involved building a comprehensive sales analytics solution using Power BI connected to a SQL Server database containing over 50,000 transaction records. The dashboard features dynamic slicers for date ranges, product categories, and sales regions. Key DAX measures were created to calculate YoY growth, running totals, and moving averages. The report includes a revenue trends page with line charts, a regional heatmap, a customer segmentation analysis using RFM scoring, and a product performance matrix. Conditional formatting highlights underperforming KPIs, and bookmarks enable drill-through navigation between summary and detail views. The final dashboard reduced the stakeholder reporting cycle from weekly manual Excel exports to real-time self-service analytics.",
  },
  {
    title: "Customer Churn Prediction",
    desc: "Machine learning pipeline using Python to predict customer churn with 87% accuracy, featuring EDA and feature engineering.",
    tags: ["Python", "Scikit-learn", "Pandas"],
    icon: LineChart,
    glow: "violet" as const,
    details:
      "Built an end-to-end machine learning pipeline in Python to predict telecom customer churn. The project started with exploratory data analysis on a dataset of 7,000+ customer records, visualizing distributions of tenure, monthly charges, and contract types using Matplotlib and Seaborn. Feature engineering steps included encoding categorical variables, creating interaction features (e.g., tenure × monthly charge), and normalizing numerical columns. Multiple models were trained and evaluated — Logistic Regression, Random Forest, Gradient Boosting, and XGBoost — with hyperparameter tuning via GridSearchCV. The final XGBoost model achieved 87% accuracy, 0.84 precision, and 0.81 recall on the test set. SHAP values were used to explain feature importance, revealing that contract type, tenure, and tech support availability were the top churn predictors. Results were compiled into a Jupyter Notebook report with actionable retention recommendations.",
  },
  {
    title: "COVID-19 Data Exploration",
    desc: "SQL-driven analysis of global COVID-19 datasets, exploring infection rates, vaccination progress, and mortality trends.",
    tags: ["SQL", "Excel", "Tableau"],
    icon: Database,
    glow: "amber" as const,
    details:
      "This project used SQL Server to query and analyze the Our World in Data COVID-19 dataset, which covers global infection, death, and vaccination statistics across 200+ countries. Complex SQL queries were written to calculate rolling infection rates, death percentages by continent, and vaccination progress as a percentage of population. CTEs and window functions were used extensively for running totals and 7-day moving averages. The cleaned and aggregated data was exported to Excel for pivot table analysis and then visualized in Tableau. The Tableau dashboard includes an interactive world map with infection density, a time-series comparison of top 10 affected countries, and a vaccination tracker with forecasting. Key insights included correlating GDP per capita with vaccination speed and identifying waves of infection across different regions.",
  },
  {
    title: "HR Attrition Analysis",
    desc: "Comprehensive analysis of employee attrition factors using Python and visualization libraries, providing retention strategies.",
    tags: ["Python", "Matplotlib", "Seaborn"],
    icon: PieChart,
    glow: "cyan" as const,
    details:
      "Analyzed the IBM HR Analytics Employee Attrition dataset (1,470 records, 35 features) using Python to uncover the primary drivers of employee turnover. The EDA phase involved creating correlation heatmaps, distribution plots for age, income, and job satisfaction, and grouped bar charts comparing attrition rates across departments, job roles, and education levels. Key findings showed that employees with low job satisfaction, frequent overtime, and fewer years at the company had significantly higher attrition. A logistic regression model was built to quantify the impact of each factor, achieving 83% accuracy. The analysis was accompanied by detailed Seaborn visualizations including violin plots, pair plots, and stacked bar charts. Final deliverables included a comprehensive Jupyter Notebook report and a slide deck with data-driven retention strategies such as targeted satisfaction surveys, overtime policy revisions, and early-tenure engagement programs.",
  },
];

const ProjectCard = ({ project }: { project: typeof projects[0] }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <TiltCard glowColor={project.glow}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-muted">
          <project.icon className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-semibold text-foreground">{project.title}</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.desc}</p>

      {expanded && (
        <div className="mb-4 text-sm text-muted-foreground/90 leading-relaxed border-l-2 border-primary/30 pl-4 animate-fade-in">
          {project.details}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="text-xs font-mono-code px-2.5 py-1 rounded-full bg-muted text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs font-mono-code text-primary hover:text-primary/80 transition-colors ml-3 shrink-0"
        >
          {expanded ? (
            <>
              Less <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              More <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </TiltCard>
  );
};

const ProjectsSection = () => (
  <section id="projects" className="relative z-10 py-24 px-6">
    <div className="max-w-5xl mx-auto">
      <ScrollReveal direction="up">
        <SectionHeading title="Projects" subtitle="Data Portfolio" gradient="violet" />
      </ScrollReveal>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <ScrollReveal key={p.title} direction={i % 2 === 0 ? "left" : "right"} delay={i * 0.1}>
            <ProjectCard project={p} />
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
