"use client";

import { useEffect, useRef, useState } from "react";

const MouseLight: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [hiddenOnHero, setHiddenOnHero] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId: number | null = null;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { x: target.x, y: target.y };
    const ease = 0.12;

    const setVars = () => {
      el.style.setProperty("--x", `${pos.x}px`);
      el.style.setProperty("--y", `${pos.y}px`);
    };

    const animate = () => {
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      pos.x += dx * ease;
      pos.y += dy * ease;
      setVars();
      if (Math.abs(dx) + Math.abs(dy) > 0.1) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    const hero = document.getElementById("hero");
    let heroObserver: IntersectionObserver | undefined;
    if (hero && "IntersectionObserver" in window) {
      heroObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          setHiddenOnHero(entry && entry.isIntersecting);
        },
        { threshold: 0.2 }
      );
      heroObserver.observe(hero);
    }

    setVars();
    window.addEventListener("mousemove", onMouseMove);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
      if (heroObserver) heroObserver.disconnect();
    };
  }, []);

  const style: React.CSSProperties = {
    background:
      "radial-gradient(180px at var(--x) var(--y), rgba(56, 189, 248, 0.14), transparent 65%)," +
      "radial-gradient(420px at var(--x) var(--y), rgba(99, 102, 241, 0.08), transparent 70%)",
  };

  return (
    <div
      aria-hidden
      ref={ref}
      className={`pointer-events-none fixed inset-0 -z-10 transition-opacity duration-300 ${
        hiddenOnHero ? "opacity-0" : "opacity-100"
      }`}
      style={style}
    />
  );
};

export default MouseLight;
