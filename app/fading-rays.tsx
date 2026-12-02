"use client";
import { useEffect, useRef } from "react";

// Leque de linhas finas da primeira hero (git efe72a1, app/rays.tsx), deitado: abre para cima a partir da base.
// Abre raio a raio, de uma ponta à outra, uma vez por carregamento ao entrar na tela.
const N = 34;
const RAYS = Array.from({ length: N }, (_, i) => {
  const a = ((-180 + (i / (N - 1)) * 180) * Math.PI) / 180; // de 180° (esquerda) a 0° (direita)
  const r0 = 150, r1 = 330 + 190 * Math.abs(Math.sin(i * 1.7)) + (i % 3) * 40;
  const f = (n: number) => Math.round(n * 100) / 100;
  return { x1: f(Math.cos(a) * r0), y1: f(Math.sin(a) * r0), x2: f(Math.cos(a) * r1), y2: f(Math.sin(a) * r1), w: i % 4 === 0 ? 4.5 : 2.4, o: 0.45 + 0.55 * Math.abs(Math.sin(i * 2.3)) };
});

export function FadingRays({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("is-pending");
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.replace("is-pending", "is-in");
      io.disconnect();
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <svg ref={ref} className={className} viewBox="-562 -562 1124 566" aria-hidden="true" focusable="false">
      {RAYS.map((r, i) => (
        <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} pathLength={1} stroke="var(--orange)" strokeWidth={r.w} strokeLinecap="round" opacity={r.o} style={{ "--i": i } as React.CSSProperties} />
      ))}
    </svg>
  );
}
