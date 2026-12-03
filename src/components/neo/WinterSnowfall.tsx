"use client";
import React, { useEffect, useRef } from "react";

interface WinterSnowfallProps {
  enabled?: boolean;
}

interface Flake {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  color: string;
}

interface CursorSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  kind: "plus" | "diamond";
}

const SNOW_COLORS = ["#38BDF8", "#7DD3FC", "#FFFFFF"];
const SPARK_COLORS = ["#38BDF8", "#1D4ED8", "#0D0D0D"];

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

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakeCount = width < 768 ? 24 : 42;
    const flakes: Flake[] = Array.from({ length: flakeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: 0.4 + Math.random() * 0.7,
      vx: (Math.random() - 0.5) * 0.25,
      size: i % 3 === 0 ? 3 : 2,
      alpha: 0.35 + Math.random() * 0.4,
      color: SNOW_COLORS[i % SNOW_COLORS.length],
    }));

    const sparks: CursorSpark[] = [];
    const pointer = { x: -999, y: -999, lastX: -999, lastY: -999 };

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - pointer.lastX;
      const dy = e.clientY - pointer.lastY;
      const dist = Math.hypot(dx, dy);

      pointer.x = e.clientX;
      pointer.y = e.clientY;

      if (dist > 14 && sparks.length < 48) {
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
        sparks.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.6,
          vy: 0.35 + Math.random() * 0.6,
          life: 0,
          maxLife: 24 + Math.random() * 14,
          size: 3 + Math.random() * 2,
          color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
          kind: Math.random() > 0.5 ? "plus" : "diamond",
        });
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);

    let tick = 0;
    let frameId = 0;

    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle ambient flakes with gentle cursor deflection
      for (const f of flakes) {
        const dx = f.x - pointer.x;
        const dy = f.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 85 && dist > 1) {
          const force = ((85 - dist) / 85) * 0.9;
          f.x += (dx / dist) * force;
          f.y += (dy / dist) * force * 0.4;
        }

        f.x += f.vx + Math.sin(tick + f.y * 0.01) * 0.18;
        f.y += f.vy;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = f.color;
        ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
      }

      // 2. Cursor-reactive Neo-Brutalist frost sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += 1;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }

        s.x += s.vx;
        s.y += s.vy;
        const progress = 1 - s.life / s.maxLife;
        ctx.globalAlpha = progress * 0.85;
        ctx.fillStyle = s.color;

        const px = Math.round(s.x);
        const py = Math.round(s.y);

        if (s.kind === "plus") {
          ctx.fillRect(px - 2, py, 5, 1.5);
          ctx.fillRect(px, py - 2, 1.5, 5);
        } else {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-s.size / 2, -s.size / 2, s.size, s.size);
          ctx.restore();
        }
      }

      ctx.globalAlpha = 1;
      frameId = window.requestAnimationFrame(render);
    };

    frameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      window.cancelAnimationFrame(frameId);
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
