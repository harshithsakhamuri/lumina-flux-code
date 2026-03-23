import { useEffect, useRef, useState } from "react";

interface SkillBarProps {
  name: string;
  level: number;
  color?: "amber" | "cyan" | "violet";
}

const colorMap = {
  amber: "bg-primary",
  cyan: "bg-secondary",
  violet: "bg-accent",
};

const glowMap = {
  amber: "shadow-[0_0_12px_hsl(38_100%_50%/0.4)]",
  cyan: "shadow-[0_0_12px_hsl(188_100%_50%/0.4)]",
  violet: "shadow-[0_0_12px_hsl(270_80%_60%/0.4)]",
};

const SkillBar = ({ name, level, color = "amber" }: SkillBarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), 200);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs font-mono text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${colorMap[color]} ${glowMap[color]}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

export default SkillBar;
