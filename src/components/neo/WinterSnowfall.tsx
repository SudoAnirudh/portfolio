"use client";
import React, { useEffect, useRef } from "react";

interface WinterSnowfallProps {
  enabled?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  kind: "square" | "cross";
  color: string;
  alpha: number;
}

const COLORS = ["#38BDF8", "#7DD3FC", "#FFFFFF", "#1D4ED8"];

export default function WinterSnowfall({ enabled = true }: WinterSnowfallProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(64, Math.max(28, Math.floor(width / 26)));
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: 0.45 + Math.random() * 0.95,
      size: i % 4 === 0 ? 4 : i % 2 === 0 ? 3 : 2,
      kind: i % 5 === 0 ? "cross" : "square",
      color: COLORS[i % COLORS.length],
      alpha: 0.35 + Math.random() * 0.5,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    let tick = 0;
    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.y * 0.01) * 0.22;
        p.y += p.vy;

        if (p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        const px = Math.round(p.x);
        const py = Math.round(p.y);

        if (p.kind === "cross") {
          ctx.fillRect(px - 2, py, 5, 1.5);
          ctx.fillRect(px, py - 2, 1.5, 5);
        } else {
          ctx.fillRect(px, py, p.size, p.size);
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 motion-reduce:hidden"
    />
  );
}
