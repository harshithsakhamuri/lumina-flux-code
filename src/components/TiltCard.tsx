import { useRef, type ReactNode, type MouseEvent } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "amber" | "cyan" | "violet";
}

const TiltCard = ({ children, className = "", glowColor = "amber" }: TiltCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const borderClass = glowColor === "amber"
    ? "neon-border-amber"
    : glowColor === "cyan"
    ? "neon-border-cyan"
    : "neon-border-violet";

  const handleMove = (e: MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(800px) rotateX(0) rotateY(0) scale(1)";
    }
  };

  return (
    <div
      ref={cardRef}
      className={`bg-card rounded-lg p-6 transition-transform duration-300 ${borderClass} ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ cursor: "none" }}
    >
      {children}
    </div>
  );
};

export default TiltCard;
