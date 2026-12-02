"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const LINKS = [
  { id: "origem", label: "Origem" },
  { id: "marcas", label: "Marcas" },
  { id: "gestao", label: "Gestão" },
];
const LIGHT = ["origem", "marcas", "gestao"]; // seções creme/laranja: vidro mais opaco

export function Navbar() {
  const [active, setActive] = useState("");
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const probe = 48; // linha logo abaixo da barra
      let under = "", current = "";
      document.querySelectorAll<HTMLElement>("main section[id], footer").forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) under = s.id;
        if (r.top <= 140 && r.bottom > 140 && LINKS.some((l) => l.id === s.id)) current = s.id;
      });
      setLight(LIGHT.includes(under));
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = LINKS.map((l) => (
    <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined} onClick={() => setOpen(false)}>
      {l.label}
    </a>
  ));

  return (
    <header className={`glassbar${light ? " is-light" : ""}${open ? " is-open" : ""}`}>
      <div className="glassbar-row">
        <a href="#inicio" aria-label="Grupo Forno, início">
          <Image src="/brand/grupo-forno-logo.svg" alt="Grupo Forno" width={955} height={162} className="logo" priority />
        </a>
        <nav aria-label="Principal" className="glassbar-links">{links}</nav>
        <button
          type="button"
          className="glassbar-menu"
          aria-expanded={open}
          aria-controls="menu-painel"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>
      <nav id="menu-painel" aria-label="Principal (celular)" className="glassbar-panel" hidden={!open}>
        {links}
      </nav>
    </header>
  );
}
