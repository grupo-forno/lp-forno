import type { Metadata } from "next";
import { Year } from "../footer";
import { DM_Sans, Krona_One } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type React from "react";
import "./ft.css";

// Identidade da Forno Trattoria (manual de identidade visual, out/2026): oliva #6F7448 · trigo #F1EACF.
// Fontes oficiais: Panchang (títulos) e General Sans (texto). Não estão no Google Fonts: usamos Krona One e DM Sans, de desenho próximo.
const display = Krona_One({ variable: "--ft-display", weight: "400", subsets: ["latin"] });
const sans = DM_Sans({ variable: "--ft-sans", subsets: ["latin"] });

const SITE = "https://www.grupofornopaulista.com";
const title = "Forno Trattoria | Em breve | Grupo Forno";
const description = "Forno Trattoria: cozinha italiana contemporânea, com massas, vinhos e ingredientes selecionados. Uma nova casa do Grupo Forno, em breve.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE}/fornotrattoria` },
  openGraph: { type: "website", locale: "pt_BR", url: "/fornotrattoria", siteName: "Grupo Forno", title, description, images: [{ url: "/ft/fachada.webp", width: 1800, height: 1013 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/ft/fachada.webp"] },
};

// Ilustrações do manual (traço único, recolorido por máscara): [arquivo, largura, altura].
const IL: Record<string, [number, number]> = {
  garrafa: [109, 338], taca: [137, 218], brinde: [346, 189], massa: [325, 160], tabua: [349, 190],
  bandeja: [290, 289], tomate: [245, 215], limao: [239, 200], pao: [239, 146], chef: [213, 294],
};
function Il({ n, className = "" }: { n: keyof typeof IL; className?: string }) {
  const [w, h] = IL[n];
  const m = `url(/ft/il-${n}.png)`;
  return <span aria-hidden="true" className={`ft-il ${className}`} style={{ aspectRatio: `${w} / ${h}`, maskImage: m, WebkitMaskImage: m } as React.CSSProperties} />;
}

const pilares = [
  { t: "Massas", d: "Do tagliatelle ao espaguete: massas preparadas com técnica, no ponto certo e com o rigor de quem leva a cozinha a sério.", img: "/ft/tagliatelle.webp", pos: "center", alt: "Ninho de tagliatelle sobre tábua de madeira" },
  { t: "Vinhos", d: "Rótulos escolhidos para acompanhar cada prato e cada celebração, servidos em um ambiente pensado para demorar.", img: "/ft/vinho.webp", pos: "35% center", alt: "Taça de vinho tinto sobre a mesa, ao lado do cardápio da casa" },
  { t: "Ingredientes", d: "Produtos extremamente selecionados, do azeite à carne, em receitas refinadas que respeitam a tradição italiana.", img: "/ft/carne.webp", pos: "center", alt: "Medalhões com purê, aspargos e parmesão" },
];

const galeria = [
  { src: "/ft/lasanha.webp", alt: "Lasanha gratinada servida com molho de tomate", w: 731, h: 913 },
  { src: "/ft/pizzetta.webp", alt: "Azeite sendo servido sobre uma pizzetta com ovo", w: 464, h: 581 },
  { src: "/ft/espaguete.webp", alt: "Espaguete enrolado em prato fundo, finalizado com manjericão", w: 673, h: 757 },
  { src: "/ft/guardanapo.webp", alt: "Mesa posta com guardanapo oliva, talheres e prato", w: 1200, h: 1600 },
];

export default function FornoTrattoria() {
  return (
    <div id="top" className={`ft ${display.variable} ${sans.variable}`}>
      <header className="ft-header">
        <Link href="/fornotrattoria" aria-label="Forno Trattoria, início"><Image className="ft-hlogo" src="/ft/logo.png" alt="Forno Trattoria" width={1308} height={773} unoptimized /></Link>
        <Link className="ft-back" href="/">Grupo Forno<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></Link>
      </header>

      <main>
        <section className="ft-hero">
          <span className="ft-pattern" aria-hidden="true" />
          <div className="ft-hero-copy">
            <p className="ft-soon"><i />Em breve</p>
            <h1><span>Cozinha italiana</span><span>contemporânea.</span></h1>
            <p className="ft-lead">Massas, vinhos e ingredientes extremamente selecionados em uma casa pensada para celebrar. Estamos preparando cada detalhe.</p>
            <div className="ft-cta">
              <a className="ft-btn ft-btn-solid" href="#a-casa">Conheça a casa</a>
              <Link className="ft-btn ft-btn-line" href="/fornopaulista">Forno Paulista Pizzaria</Link>
            </div>
          </div>
          <div className="ft-hero-art">
            <div className="ft-arch"><Image src="/ft/hero.webp" alt="Tagliatelle ao molho servido em prato fundo, em ambiente de luz baixa" width={735} height={1103} preload unoptimized /></div>
            <Image className="ft-seal" src="/ft/selo-logo.png" alt="Selo Forno Trattoria, cozinha italiana contemporânea" width={630} height={636} unoptimized />
          </div>
        </section>

        <section id="a-casa" className="ft-casa">
          <Il n="taca" className="ft-d ft-d1" />
          <Il n="massa" className="ft-d ft-d2" />
          <Il n="garrafa" className="ft-d ft-d3" />
          <Il n="tomate" className="ft-d ft-d4" />
          <div className="ft-casa-in">
            <p className="ft-eyebrow">A casa</p>
            <h2>Uma casa para celebrar a evolução da cozinha italiana.</h2>
            <p>Um espaço agradável, de valor agregado, para celebrações e conforto, onde a certeza é viver momentos genuinamente especiais. Aqui, a qualidade está em todos os aspectos, não só na comida.</p>
          </div>
        </section>

        <section id="o-que-vem" className="ft-pilares" aria-label="O que vem por aí">
          <div className="ft-wrap">
            <p className="ft-eyebrow">O que vem por aí</p>
            <ul>
              {pilares.map((p, i) => (
                <li key={p.t}>
                  <div className="ft-arch ft-arch--sm"><Image src={p.img} alt={p.alt} width={800} height={1000} style={{ objectPosition: p.pos }} unoptimized /></div>
                  <span className="ft-num">0{i + 1}</span>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="abertura" className="ft-porta">
          <div className="ft-wrap ft-porta-in">
            <Image className="ft-porta-img" src="/ft/fachada.webp" alt="Fachada da Forno Trattoria, com toldo na cor trigo e a frase cozinha italiana contemporânea" width={1800} height={1013} unoptimized />
            <div className="ft-porta-copy">
              <p className="ft-eyebrow">Abertura</p>
              <h2>A mesa já está sendo posta.</h2>
              <p>A Forno Trattoria é a nova casa do Grupo Forno. Em breve, abrimos as portas para receber você.</p>
              <Image className="ft-symbol" src="/ft/simbolo.png" alt="" width={369} height={364} unoptimized aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="ft-galeria" aria-label="Um gosto do que vem aí">
          <p className="ft-eyebrow">Um gosto do que vem aí</p>
          <ul>
            {galeria.map((g) => (
              <li key={g.src} className="ft-arch ft-arch--sm"><Image src={g.src} alt={g.alt} width={g.w} height={g.h} unoptimized /></li>
            ))}
          </ul>
          <div className="ft-marquee" aria-hidden="true">
            <div>
              {[0, 1].map((k) => (
                <div key={k}>
                  {(["garrafa", "massa", "brinde", "pao", "taca", "tomate", "tabua", "limao", "bandeja", "chef"] as const).map((n) => <Il key={n} n={n} />)}
                </div>
              ))}
            </div>
          </div>
        </section>

</main>

      <footer className="ft-foot">
        <div className="ft-foot-top">
          <div className="ft-foot-brand">
            <Image className="ft-flogo" src="/ft/logo.png" alt="Forno Trattoria" width={1308} height={773} unoptimized />
            <p>Cozinha italiana contemporânea. Uma casa do Grupo Forno, em breve.</p>
          </div>
          <nav aria-label="Navegação">
            <h2>Navegue</h2>
            <a href="#a-casa">A casa</a>
            <a href="#o-que-vem">O que vem por aí</a>
            <a href="#abertura">Abertura</a>
          </nav>
          <nav aria-label="Grupo Forno">
            <h2>Grupo Forno</h2>
            <Link href="/">Conheça o grupo</Link>
            <Link href="/fornopaulista">Forno Paulista Pizzaria</Link>
          </nav>
          <address>
            <h2>Contato</h2>
            <p>Av. João XXIII, 4651 · Santa Isabel<br />Teresina · PI · 64053-010</p>
            <a href="mailto:unidade.cd@grupofornopaulista.com">unidade.cd@grupofornopaulista.com</a>
            <a href="https://maps.app.goo.gl/g776jmK4B1W5pbGD9" target="_blank" rel="noopener noreferrer">Ver no mapa</a>
          </address>
        </div>
        <div className="ft-foot-bottom">
          <p>© <Year /> Grupo Forno. Todos os direitos reservados.</p>
          <div>
            <Link href="/privacidade">Política de privacidade</Link>
            <a href="#top">Voltar ao topo</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
