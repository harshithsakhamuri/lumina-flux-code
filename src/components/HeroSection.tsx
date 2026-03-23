import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Download, Mail } from "lucide-react";

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-label", { y: 30, opacity: 0, duration: 0.8, delay: 0.2 });
      gsap.from(".hero-name", { y: 50, opacity: 0, duration: 1, delay: 0.4 });
      gsap.from(".hero-title", { y: 40, opacity: 0, duration: 0.8, delay: 0.7 });
      gsap.from(".hero-desc", { y: 30, opacity: 0, duration: 0.8, delay: 0.9 });
      gsap.from(".hero-btns", { y: 30, opacity: 0, duration: 0.8, delay: 1.1 });
      gsap.from(".hero-stats", { y: 30, opacity: 0, duration: 0.8, delay: 1.3, stagger: 0.1 });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const downloadCV = () => {
    const a = document.createElement("a");
    a.href = "/12326473CV.pdf";
    a.download = "12326473CV.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <section ref={heroRef} className="relative z-10 min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="hero-label font-mono-code text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
          &lt; Data Analyst /&gt;
        </p>
        <h1 className="hero-name text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 text-gradient-amber">
          Harshith Sakhamuri
        </h1>
        <p className="hero-title text-lg md:text-xl text-muted-foreground mb-6">
          Turning Raw Data into Strategic Decisions
        </p>
        <p className="hero-desc text-sm text-muted-foreground/70 max-w-xl mx-auto mb-10 leading-relaxed">
          Skilled in Python, SQL, Power BI, and Excel — passionate about uncovering patterns, 
          building dashboards, and delivering actionable insights that drive business outcomes.
        </p>

        <div className="hero-btns flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={downloadCV}
            className="group inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all hover:shadow-[0_0_30px_hsl(38_100%_50%/0.3)] hover:scale-105"
          >
            <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            Download CV
          </button>
          <a
            href="mailto:harshithsakhamuri@gmail.com?subject=Opportunity: Data Analyst Role"
            className="group inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-primary/30 text-primary font-medium text-sm transition-all hover:bg-primary/10 hover:shadow-[0_0_30px_hsl(38_100%_50%/0.15)] hover:scale-105"
          >
            <Mail className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            Hire Me
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { value: "8.07", label: "CGPA" },
            { value: "10+", label: "Projects" },
            { value: "5+", label: "Certifications" },
          ].map((s) => (
            <div key={s.label} className="hero-stats text-center">
              <div className="text-2xl md:text-3xl font-bold text-gradient-amber">{s.value}</div>
              <div className="text-xs text-muted-foreground font-mono-code tracking-wider uppercase mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
