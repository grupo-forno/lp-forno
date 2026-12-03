"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type NavItem = { label: string; href: string };
const HOME_ITEMS: NavItem[] = [
  { href: "#origem", label: "Origem" },
  { href: "#marcas", label: "Marcas" },
  { href: "#gestao", label: "Gestão" },
];
const HOME_LIGHT = ["origem", "marcas", "gestao"]; // seções creme/laranja: vidro mais opaco

// items: "#id" leva a uma seção da própria página; qualquer outro valor é uma rota.
// light: ids das seções claras/laranja, onde a barra fica mais opaca.
export function Navbar({
  items = HOME_ITEMS,
  light: lightIds = HOME_LIGHT,
  homeHref = "#inicio",
}: {
  items?: NavItem[];
  light?: string[];
  homeHref?: string;
}) {
  const [active, setActive] = useState("");
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = items.filter((i) => i.href.startsWith("#")).map((i) => i.href.slice(1));
    const onScroll = () => {
      const probe = 48; // linha logo abaixo da barra
      let under = "", current = "";
      document.querySelectorAll<HTMLElement>("main section[id], footer").forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) under = s.id;
        if (r.top <= 140 && r.bottom > 140 && ids.includes(s.id)) current = s.id;
      });
      setLight(lightIds.includes(under));
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items, lightIds]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = items.map((i) =>
    i.href.startsWith("#") ? (
      <a key={i.href} href={i.href} aria-current={active === i.href.slice(1) ? "true" : undefined} onClick={() => setOpen(false)}>
        {i.label}
      </a>
    ) : (
      <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</Link>
    ),
  );

  return (
    <header className={`glassbar${light ? " is-light" : ""}${open ? " is-open" : ""}`}>
      <div className="glassbar-row">
        <Link href={homeHref} aria-label="Grupo Forno, início">
          <Image src="/brand/grupo-forno-logo.svg" alt="Grupo Forno" width={955} height={162} className="logo" priority />
        </Link>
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
