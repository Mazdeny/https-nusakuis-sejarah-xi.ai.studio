import { useEffect, useRef } from 'react';

interface ConfettiCanvasProps {
  trigger: number;
  intensity?: 'small' | 'celebration';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  alpha: number;
  shape: 'rect' | 'diamond';
}

const COLORS = ['#13314A', '#B58122', '#B4232C', '#157347', '#D9A74A', '#FFFFFF'];

export function ConfettiCanvas({ trigger, intensity = 'small' }: ConfettiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (trigger === 0) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const count = intensity === 'celebration' ? 95 : 40;
    const originX = canvas.width * 0.5;
    const originY = intensity === 'celebration' ? canvas.height * 0.28 : canvas.height * 0.42;

    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const spread = intensity === 'celebration' ? Math.PI * 1.1 : Math.PI * 0.85;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * spread;
      const speed = (intensity === 'celebration' ? 6.5 : 4.5) + Math.random() * 6.5;
      return {
        x: originX + (Math.random() - 0.5) * (intensity === 'celebration' ? 220 : 80),
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 2.5,
        size: 5 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        color: COLORS[i % COLORS.length],
        alpha: 1,
        shape: i % 3 === 0 ? 'diamond' : 'rect',
      };
    });

    let rafId = 0;
    let frame = 0;
    const maxFrames = intensity === 'celebration' ? 140 : 80;

    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22; // gravity
        p.vx *= 0.99;
        p.rotation += p.vRot;
        p.alpha = Math.max(0, 1 - frame / maxFrames);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (p.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.65);
          ctx.lineTo(p.size * 0.55, 0);
          ctx.lineTo(0, p.size * 0.65);
          ctx.lineTo(-p.size * 0.55, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
        }
        ctx.restore();
      }

      if (frame < maxFrames) {
        rafId = window.requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [trigger, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
