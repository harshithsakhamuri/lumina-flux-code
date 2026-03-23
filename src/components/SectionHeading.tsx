interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  gradient?: "amber" | "cyan" | "violet";
}

const gradientClass = {
  amber: "text-gradient-amber",
  cyan: "text-gradient-cyan",
  violet: "text-gradient-violet",
};

const SectionHeading = ({ title, subtitle, gradient = "amber" }: SectionHeadingProps) => (
  <div className="mb-12 text-center">
    <h2 className={`text-3xl md:text-4xl font-bold mb-3 ${gradientClass[gradient]}`}>
      {title}
    </h2>
    {subtitle && (
      <p className="text-muted-foreground text-sm font-mono-code tracking-wider uppercase">
        {subtitle}
      </p>
    )}
    <div className="mt-4 mx-auto w-16 h-0.5 bg-primary/40 rounded-full" />
  </div>
);

export default SectionHeading;
