// Desenho radial do símbolo, em grande escala. Decorativo.
const RAYS = Array.from({ length: 34 }, (_, i) => {
  const a = ((-95 - (i / 33) * 175) * Math.PI) / 180; // leque de -95° a -270°
  const r0 = 150;
  const r1 = 330 + 190 * Math.abs(Math.sin(i * 1.7)) + (i % 3) * 40;
  return {
    x1: Math.cos(a) * r0,
    y1: Math.sin(a) * r0,
    x2: Math.cos(a) * r1,
    y2: Math.sin(a) * r1,
    o: 0.35 + 0.65 * (1 - i / 40),
  };
});

export function Rays({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-560 -560 1120 1120" aria-hidden="true" focusable="false">
      {RAYS.map((r, i) => (
        <line
          key={i}
          x1={r.x1}
          y1={r.y1}
          x2={r.x2}
          y2={r.y2}
          stroke="var(--orange)"
          strokeWidth={i % 4 === 0 ? 3 : 1.6}
          strokeLinecap="round"
          opacity={r.o}
        />
      ))}
    </svg>
  );
}
