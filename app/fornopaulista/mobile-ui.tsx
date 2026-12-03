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
