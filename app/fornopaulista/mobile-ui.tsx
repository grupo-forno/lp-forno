"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Item = { label: string; href: string; external?: boolean; internal?: boolean };

export function Cart() {
  return (
    <svg className="fp-cart" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
      <path d="M2 3h3l2.6 12.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20.5 7H6" />
    </svg>
  );
}

export function Out() {
  return (
    <svg className="fp-out" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
  );
}

export function GoogleG() {
  return (
    <svg className="fp-g" viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" /><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" /><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" /><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" /></svg>
  );
}

// Seção de avaliações: marca o estado "pending/in" para as animações de entrada (sem JS, tudo aparece normalmente).
export function RevFx({ id }: { id: string }) {
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.fx = "in";
      return;
    }
    el.dataset.fx = "pending";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.fx = "in";
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [id]);
  return null;
}

// Número que sobe de 0 até o valor quando aparece na tela.
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fmt = (n: number) => Math.round(n).toLocaleString("pt-BR");
    el.textContent = "0";
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / 1600);
        el.textContent = fmt(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return <span ref={ref}>{to.toLocaleString("pt-BR")}</span>;
}

export function WhatsApp() {
  return (
    <svg className="fp-wa" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.08.89.9-3-.2-.31A8.1 8.1 0 1 1 12.04 20Zm4.45-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12s-.63.79-.77.95c-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-1.95-1.2 7.3 7.3 0 0 1-1.35-1.68c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3s-.84.82-.84 2 .86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" /></svg>
  );
}

// Menu hambúrguer (≤820px): fecha ao clicar num link, com Esc ou clicando fora; trava a rolagem do body enquanto aberto.
export function MobileMenu({ items, orderHref }: { items: Item[]; orderHref: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 821px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    mq.addEventListener("change", onMq);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      mq.removeEventListener("change", onMq);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="fp-mm" ref={ref}>
      <button type="button" className="fp-mm-btn" aria-expanded={open} aria-controls="fp-mm-panel" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen((v) => !v)}>
        <span className="fp-mm-ico" aria-hidden="true" />
      </button>
      <div id="fp-mm-panel" className="fp-mm-panel" hidden={!open}>
        <nav aria-label="Menu">
          {items.map((n) =>
            n.internal ? (
              <Link key={n.label} href={n.href} onClick={close}>{n.label}</Link>
            ) : (
              <a key={n.label} href={n.href} onClick={close} {...(n.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{n.label}</a>
            ),
          )}
        </nav>
        <a className="fp-btn fp-btn-red" href={orderHref} onClick={close}><Cart />Fazer pedido</a>
      </div>
    </div>
  );
}

// Barra fixa de pedido (≤820px): aparece depois que o hero sai da tela e some quando as unidades estão visíveis.
export function OrderBar({ orderHref, menuHref }: { orderHref: string; menuHref: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const units = document.getElementById("unidades");
    if (!hero || !units) return;
    let heroOut = false;
    let unitsIn = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroOut = !e.isIntersecting;
        else unitsIn = e.isIntersecting;
      }
      setOn(heroOut && !unitsIn);
    });
    io.observe(hero);
    io.observe(units);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`fp-bar${on ? " is-on" : ""}`} inert={!on}>
      <a className="fp-btn fp-btn--md fp-btn-red" href={orderHref}><Cart />Fazer pedido</a>
      <a className="fp-btn fp-btn--md fp-btn-cream" href={menuHref} target="_blank" rel="noopener noreferrer">Cardápio</a>
    </div>
  );
}
