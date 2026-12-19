import React, { useEffect, useRef } from "react";

export default function FallingPetals({ density = 18 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = null;
    let resizeTimer = null;

    // Lighter particle count on small mobile screens for silky 60fps battery efficiency
    const count = width < 640 ? Math.min(density, 12) : density;

    const colors = [
      "rgba(232, 152, 168, 0.56)",
      "rgba(244, 185, 196, 0.50)",
      "rgba(223, 188, 104, 0.40)",
      "rgba(245, 158, 11, 0.30)",
    ];

    const petals = Array.from({ length: count }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 6.5,
      speedY: 0.45 + Math.random() * 0.7,
      speedX: -0.22 + Math.random() * 0.44,
      swayAmp: 0.38 + Math.random() * 0.72,
      swayPhase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.022,
      flip: Math.random() * Math.PI,
      flipSpeed: 0.014 + Math.random() * 0.018,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 150);
    };

    const render = () => {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.speedY;
        p.swayPhase += 0.015;
        p.x += p.speedX + Math.sin(p.swayPhase) * p.swayAmp;
        p.rot += p.rotSpeed;
        p.flip += p.flipSpeed;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.max(0.28, Math.abs(Math.cos(p.flip))));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(
          p.size * 0.9,
          -p.size * 0.5,
          p.size * 0.8,
          p.size * 0.8,
          0,
          p.size
        );
        ctx.bezierCurveTo(
          -p.size * 0.8,
          p.size * 0.8,
          -p.size * 0.9,
          -p.size * 0.5,
          0,
          -p.size
        );
        ctx.fill();
        ctx.restore();
      }
      rafId = requestAnimationFrame(render);
    };

    const onVisibility = () => {
      if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-20 pointer-events-none"
      aria-hidden="true"
    />
  );
}
