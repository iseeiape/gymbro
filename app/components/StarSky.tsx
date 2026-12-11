"use client";

import { useEffect, useRef } from "react";

// Cer cu constelații: stele care plutesc, linii între vecinii apropiați, atrase ușor de mouse.
// Respectă prefers-reduced-motion (un singur cadru static) și se oprește când tabul e ascuns.
export default function StarSky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type Star = { x: number; y: number; vx: number; vy: number; r: number; g: boolean };
    let W = 0, H = 0, stars: Star[] = [], raf = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      W = canvas.width = window.innerWidth * dpr;
      H = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      const n = Math.min(120, Math.floor((window.innerWidth * window.innerHeight) / 11000));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.15 * dpr,
        vy: (Math.random() - 0.5) * 0.15 * dpr,
        r: (Math.random() * 1.3 + 0.3) * dpr,
        g: Math.random() < 0.25,
      }));
    };

    const D = 130 * dpr;
    const frame = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) {
        if (!reduce) {
          s.x += s.vx; s.y += s.vy;
          if (s.x < 0 || s.x > W) s.vx *= -1;
          if (s.y < 0 || s.y > H) s.vy *= -1;
          if (Math.hypot(s.x - mouse.x, s.y - mouse.y) < 200 * dpr) {
            s.x += (mouse.x - s.x) * 0.002;
            s.y += (mouse.y - s.y) * 0.002;
          }
        }
      }
      ctx.lineWidth = 0.6 * dpr;
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const a = stars[i], b = stars[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < D) {
            const k = 1 - d / D;
            ctx.strokeStyle = a.g || b.g ? `rgba(52,211,153,${0.22 * k})` : `rgba(167,139,250,${0.25 * k})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const s of stars) {
        const tw = reduce ? 0.9 : 0.6 + 0.4 * Math.sin(t / 600 + s.x);
        ctx.fillStyle = s.g ? `rgba(110,231,183,${tw})` : `rgba(221,214,254,${tw})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: MouseEvent) => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; };
    const onVis = () => { if (!document.hidden && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } };

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none" />
      <div aria-hidden="true" className="fixed -top-52 -left-40 w-[620px] h-[620px] rounded-full bg-violet-800 blur-[120px] opacity-30 pointer-events-none z-0" />
      <div aria-hidden="true" className="fixed -bottom-56 -right-36 w-[520px] h-[520px] rounded-full bg-emerald-700 blur-[120px] opacity-20 pointer-events-none z-0" />
    </>
  );
}
