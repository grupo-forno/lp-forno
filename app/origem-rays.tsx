"use client";
import { useEffect, useRef } from "react";

// Fragmento dos raios do símbolo oficial no fundo da seção Origem.
// Sem JS ou com movimento reduzido, aparece direto.
export function OrigemRays() {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("is-in"); el.parentElement?.classList.add("is-in"); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <img ref={ref} className="origem-rays" src="/brand/grupo-forno-simbolo.svg" alt="" aria-hidden="true" width={273} height={160} loading="lazy" decoding="async" />;
}
