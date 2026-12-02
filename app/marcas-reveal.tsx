"use client";
import { useEffect } from "react";

// Faz a camada laranja de "Nossas marcas" subir uma vez quando a borda recortada entra na tela.
// Se a seção já estiver visível (carregou em /#marcas) ou o usuário vier por âncora, fica pronta, sem animação.
export function MarcasReveal() {
  useEffect(() => {
    const sec = document.getElementById("marcas");
    if (!sec || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (location.hash === "#marcas" || sec.getBoundingClientRect().top < innerHeight) return;

    sec.classList.add("is-pending");
    const ready = () => { sec.classList.remove("is-pending"); io.disconnect(); };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      sec.classList.remove("is-pending");
      sec.classList.add("is-rising");
      io.disconnect();
    });
    io.observe(sec);
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest('a[href="#marcas"]')) ready();
    };
    const onHash = () => location.hash === "#marcas" && ready();
    document.addEventListener("click", onClick);
    addEventListener("hashchange", onHash);
    return () => { io.disconnect(); document.removeEventListener("click", onClick); removeEventListener("hashchange", onHash); };
  }, []);
  return null;
}
