import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

interface FloatingShape {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  type: "ring" | "triangle" | "diamond" | "hexagon";
  color: string;
  alpha: number;
  pulsePhase: number;
  pulseSpeed: number;
}

interface GlowOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: { r: number; g: number; b: number };
  alpha: number;
  pulsePhase: number;
}

const COLORS = [
  "rgba(255, 170, 0,",
  "rgba(0, 210, 255,",
  "rgba(140, 80, 255,",
];

const ORB_COLORS = [
  { r: 255, g: 170, b: 0 },
  { r: 0, g: 210, b: 255 },
  { r: 140, g: 80, b: 255 },
];

const ParticleCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const glowColorRef = useRef({ r: 255, g: 170, b: 0, a: 0.1 });
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId: number;
    let particles: Particle[] = [];
    let shapes: FloatingShape[] = [];
    let orbs: GlowOrb[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // More particles - 150+ for density
    const particleCount = Math.min(180, Math.floor(window.innerWidth / 8));
    for (let i = 0; i < particleCount; i++) {
      const colorIdx = Math.floor(Math.random() * COLORS.length);
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2.5 + 0.8,
        color: COLORS[colorIdx],
        alpha: Math.random() * 0.6 + 0.3,
      });
    }

    // Floating geometric shapes
    const shapeTypes: FloatingShape["type"][] = ["ring", "triangle", "diamond", "hexagon"];
    for (let i = 0; i < 12; i++) {
      shapes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 30 + 15,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.01,
        type: shapeTypes[Math.floor(Math.random() * shapeTypes.length)],
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: Math.random() * 0.15 + 0.05,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
      });
    }

    // Glowing orbs - large, soft, ambient
    for (let i = 0; i < 6; i++) {
      orbs.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        radius: Math.random() * 150 + 80,
        color: ORB_COLORS[Math.floor(Math.random() * ORB_COLORS.length)],
        alpha: Math.random() * 0.04 + 0.02,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMouseMove);

    const onScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      if (scrollY < vh) {
        glowColorRef.current = { r: 255, g: 170, b: 0, a: 0.1 };
      } else if (scrollY < vh * 2.5) {
        glowColorRef.current = { r: 0, g: 210, b: 255, a: 0.1 };
      } else {
        glowColorRef.current = { r: 140, g: 80, b: 255, a: 0.1 };
      }
    };
    window.addEventListener("scroll", onScroll);

    const drawHexagon = (cx: number, cy: number, size: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const x = cx + size * Math.cos(angle);
        const y = cy + size * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
    };

    const drawShape = (shape: FloatingShape) => {
      ctx.save();
      ctx.translate(shape.x, shape.y);
      ctx.rotate(shape.rotation);
      const pulse = Math.sin(shape.pulsePhase) * 0.3 + 0.7;
      const a = shape.alpha * pulse;

      ctx.strokeStyle = `${shape.color}${a})`;
      ctx.lineWidth = 1;

      switch (shape.type) {
        case "ring":
          ctx.beginPath();
          ctx.arc(0, 0, shape.size, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, shape.size * 0.6, 0, Math.PI * 2);
          ctx.stroke();
          break;
        case "triangle":
          ctx.beginPath();
          ctx.moveTo(0, -shape.size);
          ctx.lineTo(shape.size * 0.866, shape.size * 0.5);
          ctx.lineTo(-shape.size * 0.866, shape.size * 0.5);
          ctx.closePath();
          ctx.stroke();
          break;
        case "diamond":
          ctx.beginPath();
          ctx.moveTo(0, -shape.size);
          ctx.lineTo(shape.size * 0.6, 0);
          ctx.lineTo(0, shape.size);
          ctx.lineTo(-shape.size * 0.6, 0);
          ctx.closePath();
          ctx.stroke();
          break;
        case "hexagon":
          drawHexagon(0, 0, shape.size);
          ctx.stroke();
          break;
      }
      ctx.restore();
    };

    const animate = () => {
      timeRef.current += 0.016;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw glowing orbs (ambient light blobs)
      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        if (orb.x < -orb.radius) orb.x = canvas.width + orb.radius;
        if (orb.x > canvas.width + orb.radius) orb.x = -orb.radius;
        if (orb.y < -orb.radius) orb.y = canvas.height + orb.radius;
        if (orb.y > canvas.height + orb.radius) orb.y = -orb.radius;
        orb.pulsePhase += 0.008;

        const pulse = Math.sin(orb.pulsePhase) * 0.5 + 0.5;
        const a = orb.alpha * (0.5 + pulse * 0.5);
        const grd = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
        grd.addColorStop(0, `rgba(${orb.color.r},${orb.color.g},${orb.color.b},${a})`);
        grd.addColorStop(0.5, `rgba(${orb.color.r},${orb.color.g},${orb.color.b},${a * 0.3})`);
        grd.addColorStop(1, "transparent");
        ctx.fillStyle = grd;
        ctx.fillRect(orb.x - orb.radius, orb.y - orb.radius, orb.radius * 2, orb.radius * 2);
      }

      // Mouse glow - larger & more intense
      const gc = glowColorRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const grd = ctx.createRadialGradient(mx, my, 0, mx, my, 500);
      grd.addColorStop(0, `rgba(${gc.r},${gc.g},${gc.b},${gc.a})`);
      grd.addColorStop(0.4, `rgba(${gc.r},${gc.g},${gc.b},${gc.a * 0.3})`);
      grd.addColorStop(1, "transparent");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw floating shapes
      for (const shape of shapes) {
        shape.x += shape.vx;
        shape.y += shape.vy;
        shape.rotation += shape.rotationSpeed;
        shape.pulsePhase += shape.pulseSpeed;
        if (shape.x < -50) shape.x = canvas.width + 50;
        if (shape.x > canvas.width + 50) shape.x = -50;
        if (shape.y < -50) shape.y = canvas.height + 50;
        if (shape.y > canvas.height + 50) shape.y = -50;

        // Mouse proximity brightens shapes
        const sdx = shape.x - mx;
        const sdy = shape.y - my;
        const sDist = Math.sqrt(sdx * sdx + sdy * sdy);
        if (sDist < 300) {
          shape.alpha = Math.min(0.3, shape.alpha + 0.002);
        } else {
          shape.alpha = Math.max(0.05, shape.alpha - 0.001);
        }

        drawShape(shape);
      }

      // Draw particles & connections
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Pulsing alpha
        const pulseAlpha = p.alpha * (0.7 + Math.sin(timeRef.current * 2 + i) * 0.3);

        // Draw particle with glow
        const pgrd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4);
        pgrd.addColorStop(0, `${p.color}${pulseAlpha})`);
        pgrd.addColorStop(0.5, `${p.color}${pulseAlpha * 0.3})`);
        pgrd.addColorStop(1, `${p.color}0)`);
        ctx.fillStyle = pgrd;
        ctx.fillRect(p.x - p.radius * 4, p.y - p.radius * 4, p.radius * 8, p.radius * 8);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${pulseAlpha})`;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `${p.color}${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        // Mouse interaction - stronger
        const mdx = p.x - mx;
        const mdy = p.y - my;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 250) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mx, my);
          ctx.strokeStyle = `${p.color}${0.3 * (1 - mDist / 250)})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Push particles away slightly from mouse for dynamic feel
          const force = (250 - mDist) / 250 * 0.3;
          p.vx += (mdx / mDist) * force * 0.1;
          p.vy += (mdy / mDist) * force * 0.1;

          // Clamp velocity
          const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
          if (speed > 1.5) {
            p.vx = (p.vx / speed) * 1.5;
            p.vy = (p.vy / speed) * 1.5;
          }
        }
      }

      // Scan line effect (subtle)
      const scanY = (timeRef.current * 50) % canvas.height;
      const scanGrd = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30);
      scanGrd.addColorStop(0, "transparent");
      scanGrd.addColorStop(0.5, `rgba(${gc.r},${gc.g},${gc.b},0.015)`);
      scanGrd.addColorStop(1, "transparent");
      ctx.fillStyle = scanGrd;
      ctx.fillRect(0, scanY - 30, canvas.width, 60);

      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: "linear-gradient(180deg, #020205 0%, #08090a 50%, #0d0d12 100%)" }}
    />
  );
};

export default ParticleCanvas;
