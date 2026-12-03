import { readdirSync } from "node:fs";
import type { Metadata } from "next";
import { Bebas_Neue, Lexend, Libre_Caslon_Condensed } from "next/font/google";
import Image from "next/image";
import type React from "react";
import Link from "next/link";
import { Year } from "../footer";
import { Cart, MobileMenu, CountUp, GoogleG, Kids, Out, OrderBar, Reserva, RevFx, ScrollFx, WhatsApp } from "./mobile-ui";

// Identidade própria da Forno Paulista (manual de identidade visual, set/2026):
// vinho #541213 · vermelho vivo · off-white #F5F1E9. Fontes oficiais: Spalla (títulos) e Actay (apoio).
// Spalla e Actay não estão no Google Fonts: usamos substitutas de desenho próximo até haver os arquivos oficiais.
const display = Libre_Caslon_Condensed({ variable: "--fp-display", weight: ["600", "700"], subsets: ["latin"] });
const sans = Lexend({ variable: "--fp-sans", subsets: ["latin"] });
// Bebas Neue só no selo do iFood (a tipografia do selo original é condensada, em caixa alta).
const badgeFont = Bebas_Neue({ variable: "--fp-badge", weight: "400", subsets: ["latin"] });

const SITE = "https://www.grupofornopaulista.com";
const CARDAPIO = "https://cardapio.grupofornopaulista.com/";
const title = "Forno Paulista Pizzaria | Grupo Forno";
const description = "Forno Paulista Pizzaria: pizzas artesanais desde 2017, Super Restaurante iFood e 1º lugar de melhor pizzaria de Teresina. Escolha a unidade e faça seu pedido.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE}/fornopaulista` },
  openGraph: { type: "website", locale: "pt_BR", url: "/fornopaulista", siteName: "Grupo Forno", title, description },
  twitter: { card: "summary_large_image", title, description },
};

// Dados das unidades: hub de pedidos do grupo (pedeforno.grupofornopaulista.com).
// TODO(config): horario, whatsapp/telefone e servicos ficam vazios até haver os dados oficiais.
// Campos vazios não aparecem no card. whatsapp: só dígitos com DDI (ex.: 5586...). servicos: ex. "Salão · Delivery · Retirada".
const unidades = [
  { slug: "fornopaulistaleste", nota: "4,4", avals: 1264, nome: "Hugo Napoleão", endereco: "Rua Hugo Napoleão, 1778, Fátima", mapa: "https://maps.app.goo.gl/ULCJ1BwbcY5JpVh86", horario: "", whatsapp: "5586995709028", telefone: "", servicos: "" },
  { slug: "fornopaulistadomseverino", kids: true, nota: "4,3", avals: 584, nome: "Dom Severino", endereco: "Av. Dom Severino, 2710", mapa: "https://maps.app.goo.gl/3Uw6vJfbenHqwrxB7", horario: "", whatsapp: "558688652928", telefone: "", servicos: "" },
  { slug: "fornopaulistasul", nota: "4,6", avals: 878, nome: "Sul", endereco: "Av. Prof. Valter Alencar, 1068", mapa: "https://maps.app.goo.gl/aeuYFQM3SX1TRvdV7", horario: "", whatsapp: "558695428466", telefone: "", servicos: "" },
  { slug: "fornopaulistadirceu", kids: true, nota: "4,6", avals: 399, nome: "Dirceu", endereco: "Av. Joaquim Nelson, 1971", mapa: "https://maps.app.goo.gl/GcuenyDuRwcSFLRQ6", horario: "", whatsapp: "558681853000", telefone: "", servicos: "" },
];
const INSTAGRAM = "https://www.instagram.com/fornopaulista";
// Avaliações reais do Google Maps (texto original, sem edição). Notas/totais lidos nas páginas das unidades.
const avaliacoes = [
  { nome: "Vilmara Sales", link: "https://share.google/mv9KL3RpClcpfR6ir", unidade: "Dirceu", texto: "Contratamos a Forno Paulista para fornecer as pizzas do nosso evento corporativo e ficamos muito satisfeitos com a experiência! Mesmo diante de um imprevisto da nossa parte, eles nos atenderam prontamente, sem colocar qualquer dificuldade, e entregaram tudo conforme o combinado. As pizzas estavam deliciosas e todos amaram! Com certeza, contaremos com a Forno Paulista novamente em nossos próximos eventos." },
  { nome: "Riyadh Levi", link: "https://share.google/yHqVNUYl43MDKhZA3", unidade: "Hugo Napoleão", texto: "Pizza excelente, massa fina, bem recheada e bastante suculenta. Degustei as pizzas acompanhado de uma cajuina espetacular de tão gelada, tive que pedir outra. Contudo, para mim estava tudo caprichado e saboroso, sem falar do atendimento atencioso que tive. No geral, recomendo." },
  { nome: "Airton Costa", link: "https://share.google/pMOGQOL8OutF7SOuA", unidade: "Dirceu", texto: "Gostei muito do ambiente. A moça que me atendeu foi muito simpática e além disso a pizza estava bem recheada e uma delícia. Voltarei mais vezes." },
  { nome: "Lud", link: "https://share.google/hjAWXYIKWXRF4nYXL", unidade: "Dom Severino", texto: "Encontrei essa pizzaria por acaso e aproveitei para conhecer. Pedi uma pizza nordestina com mussarela para viagem. Fui bem atendida e meu pedido ficou pronto entre 20 a 25 min. Gostei da pizza." },
  { nome: "Victor Geovane", link: "https://share.google/gunEaRY9LotwMSqL2", unidade: "Dirceu", texto: "Pizza estava simplimente fantástica Maria bonita delícia N poderia de fala atendente Glicia ela eh profissional Nota 10 seu atendimento voltarei mas vezes 🥇👍🏼" },
  { nome: "Rafael Lacerda", link: "https://share.google/7yY5MSouPrwG6Qwys", unidade: "Sul", texto: "Foi uma boa experiência! Vânia Cristina, muito bom o atendimento." },
  { nome: "Antonio Carlos da Silva", link: "https://share.google/iisJNtHXkVhm8qPKG", unidade: "Sul", texto: "Atendente Lorena, muito prestativo e uma excelente audição. Parabéns a Pizzaria Forno Paulista." },
];
const totalAvals = unidades.reduce((t, u) => t + u.avals, 0);
const fmt = (n: number) => n.toLocaleString("pt-BR");

const pedido = (slug: string) => `https://fornopaulista.tuigoapp.com.br/${slug}/pedidos`;

// Pilares: derivados do posicionamento da marca no manual.
const pilares = [
  { n: "01", t: "Qualidade do ingrediente", d: "Dedicação obsessiva à qualidade, da escolha dos ingredientes ao preparo." },
  { n: "02", t: "Padrão em cada unidade", d: "Precisão nos processos e padronização rigorosa: a mesma pizza em qualquer unidade." },
  { n: "03", t: "Delivery ágil, atendimento próximo", d: "Agilidade e alta escala no delivery, com atendimento humanizado." },
];

// Vídeos curtos (motions) da seção "Cardápio": basta colocar .mp4/.webm em public/fp/motion/.
const motion = (() => {
  try {
    return readdirSync(`${process.cwd()}/public/fp/motion`).filter((f) => /\.(mp4|webm)$/i.test(f)).sort();
  } catch {
    return [];
  }
})();

// TODO(ano): confirmar o ano do prêmio "Melhor pizzaria do Piauí" (iFood) e passar o rótulo para "ANO · iFood".
const premios = [
  { k: "iFood", t: "Melhor pizzaria do Piauí", d: "Eleita pelo iFood.", art: "piaui" },
  { k: "2026 · iFood", t: "Top 5 maiores pizzarias do Nordeste", d: "Este ano, entre as cinco maiores da região.", art: "top5" },
  { k: "2026 · Pizza Masters BR", t: "1º lugar, melhor pizzaria de Teresina", d: "Eleita no voto popular, em 17/08/2026.", art: "masters" },
];

const cardapio = ["Pizzas salgadas e doces", "Delícia Paulista", "Crostinis", "Bordinhas", "Esfirras doces e salgadas"];

const fotos = [
  { src: "/fp/foto-salame.jpg", alt: "Pizza de salame com cebola roxa, geleia escura e creme de queijo maçaricado", w: 1331, h: 2000 },
  { src: "/fp/foto-borda.jpg", alt: "Borda dourada de pizza com manjericão, tomate e creme de queijo", w: 1331, h: 2000 },
  { src: "/fp/foto-cremes.jpg", alt: "Pizza de salame com fios de creme de queijo maçaricado e pimentas", w: 2000, h: 1331 },
  { src: "/fp/foto-carne.jpg", alt: "Detalhe de pizza com carne, creme de queijo e tomate cereja", w: 1331, h: 2000 },
];

const ld = {
  "@context": "https://schema.org",
  "@graph": unidades.map((u) => ({
    "@type": "Restaurant",
    name: `Forno Paulista Pizzaria, unidade ${u.nome}`,
    url: `${SITE}/fornopaulista`,
    foundingDate: "2017-07-26",
    hasMap: u.mapa,
    address: { "@type": "PostalAddress", streetAddress: u.endereco },
    parentOrganization: { "@type": "Organization", name: "Grupo Forno", url: `${SITE}/` },
  })),
};

// Mandala do símbolo (grafismo do manual): anéis de fatias com a coroa voltada para fora.
const RINGS = [
  { n: 8, r: 70, s: 34 },
  { n: 16, r: 140, s: 38 },
  { n: 24, r: 210, s: 42 },
  { n: 32, r: 280, s: 46 },
];
function Mandala({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      {RINGS.map((ring, k) =>
        Array.from({ length: ring.n }, (_, i) => (
          <span
            key={`${k}-${i}`}
            className="fp-sym"
            style={{
              width: ring.s,
              height: ring.s * 1.32,
              transform: `rotate(${(360 / ring.n) * i + (k % 2 ? 360 / ring.n / 2 : 0)}deg) translateY(-${ring.r}px)`,
              animationDelay: `${k * 90 + i * 12}ms`,
            }}
          />
        )),
      )}
    </div>
  );
}

// Selo "Super Restaurante" do iFood, redesenhado em vetor a partir da arte original (sem ano).
// Contorno com 12 lóbulos: raio (em um viewBox de 200) a cada 1° do vale ao pico, medido no selo original.
const LOBE = [86.8, 87.15, 88.1, 89.4, 90.8, 91.7, 92.5, 93.45, 94.2, 94.7, 95.05, 95.6, 95.75, 95.85, 96.05];
const SCALLOP = Array.from({ length: 360 }, (_, i) => {
  const e = Math.abs(((i + 15) % 30) - 15); // distância (°) ao pico mais próximo
  const d = Math.min(Math.max(15 - e - 0.5, 0), 14);
  const k = Math.floor(d);
  const rr = LOBE[k] + (LOBE[Math.min(k + 1, 14)] - LOBE[k]) * (d - k);
  const a = ((i - 90) * Math.PI) / 180;
  return `${(100 + rr * Math.cos(a)).toFixed(2)},${(100 + rr * Math.sin(a)).toFixed(2)}`;
}).join(" ");
const STAR = Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5;
  const rr = i % 2 ? 19.5 : 39;
  return `${(100 + rr * Math.cos(a)).toFixed(2)},${(98.1 + rr * Math.sin(a)).toFixed(2)}`;
}).join(" ");
function SuperBadge({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" role="img" aria-label="Super Restaurante iFood">
      <defs>
        <path id="sb-top" d="M 44.8 100 A 55.2 55.2 0 0 1 155.2 100" />
        <path id="sb-bot" d="M 26.5 100 A 73.5 73.5 0 0 0 173.5 100" />
      </defs>
      <polygon points={SCALLOP} fill="#f50005" />
      <polygon points={STAR} fill="#fff" />
      <g fill="#fff" style={{ fontFamily: "var(--fp-badge), 'Bebas Neue', Impact, sans-serif" }} fontSize="26" textAnchor="middle">
        <text textLength="116.4" lengthAdjust="spacingAndGlyphs"><textPath href="#sb-top" startOffset="50%">SOMOS UM SUPER</textPath></text>
        <text textLength="156.5" lengthAdjust="spacing"><textPath href="#sb-bot" startOffset="50%">RESTAURANTE</textPath></text>
      </g>
    </svg>
  );
}

// Medalha dourada "Melhor pizzaria do Piauí", no mesmo estilo da medalha Top 5 do iFood.
const SEAL = Array.from({ length: 360 }, (_, i) => {
  const rr = 88 + 5 * Math.cos((i * 24 * Math.PI) / 180);
  const a = ((i - 90) * Math.PI) / 180;
  return `${(100 + rr * Math.cos(a)).toFixed(2)},${(100 + rr * Math.sin(a)).toFixed(2)}`;
}).join(" ");
const STUDS = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2;
  return [100 + 63 * Math.cos(a), 100 + 63 * Math.sin(a)] as const;
});
function MedalPiaui({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 256" role="img" aria-label="Melhor pizzaria do Piauí, segundo o iFood">
      <defs>
        <linearGradient id="md-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe583" />
          <stop offset=".5" stopColor="#e9b02a" />
          <stop offset="1" stopColor="#b9780c" />
        </linearGradient>
        <linearGradient id="md-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbe98e" />
          <stop offset="1" stopColor="#eab932" />
        </linearGradient>
        <linearGradient id="md-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a30000" />
          <stop offset=".6" stopColor="#d10a0a" />
          <stop offset="1" stopColor="#930000" />
        </linearGradient>
      </defs>
      <polygon points="62,128 108,140 94,238 75,218 50,244" fill="url(#md-red)" stroke="url(#md-gold)" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="138,128 92,140 106,238 125,218 150,244" fill="url(#md-red)" stroke="url(#md-gold)" strokeWidth="3" strokeLinejoin="round" />
      <polygon points={SEAL} fill="url(#md-gold)" />
      <circle cx="100" cy="100" r="74" fill="none" stroke="#fff3b0" strokeOpacity=".7" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="71" fill="url(#md-face)" stroke="#c88a14" strokeWidth="2" />
      {STUDS.map(([x, y], i) => (
        <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="2.6" fill="url(#md-gold)" stroke="#b9780c" strokeWidth=".6" />
      ))}
      <circle cx="100" cy="100" r="55" fill="none" stroke="#c88a14" strokeWidth="1" strokeOpacity=".7" />
      <g textAnchor="middle" fontWeight="800" style={{ fontFamily: "var(--fp-sans), system-ui, sans-serif" }}>
        <text x="100" y="72" fontSize="9" fill="#d10a0a">ELEITA A</text>
        <text x="100" y="93" fontSize="20" fill="#4a0a0a">MELHOR</text>
        <text x="100" y="108" fontSize="10.5" fill="#d10a0a">PIZZARIA DO</text>
        <text x="100" y="129" fontSize="23" fill="#e00505">PIAUÍ</text>
        <text x="100" y="142" fontSize="6.6" fill="#4a0a0a" letterSpacing=".4">SEGUNDO O <tspan fill="#d10a0a" fontStyle="italic">iFood</tspan></text>
      </g>
    </svg>
  );
}

const NAV = [
  { label: "A marca", href: "#marca" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Unidades", href: "#unidades" },
  { label: "Reservas", href: "#reservas" },
  { label: "Cardápio", href: CARDAPIO, external: true },
  { label: "Grupo Forno", href: "/", internal: true },
];

const contatoLink = (u: (typeof unidades)[number]) => {
  const wa = u.whatsapp.replace(/\D/g, "");
  if (wa) return { href: `https://wa.me/${wa}`, label: "WhatsApp", wa: true };
  const tel = u.telefone.replace(/[^\d+]/g, "");
  if (tel) return { href: `tel:${tel}`, label: u.telefone, wa: false };
  return null;
};

export default function FornoPaulista() {
  return (
    <div className={`fp ${display.variable} ${sans.variable} ${badgeFont.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>

      <header className="fp-header">
        <div className="fp-header-row">
          <Link href="/fornopaulista" className="fp-brand" aria-label="Forno Paulista Pizzaria, início">
            <span className="fp-logo-mask" role="img" aria-label="Forno Paulista Pizzaria" />
          </Link>
          <nav aria-label="Principal" className="fp-nav">
            {NAV.map((n) =>
              n.internal ? (
                <Link key={n.label} href={n.href}>{n.label}</Link>
              ) : (
                <a key={n.label} href={n.href} {...(n.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{n.label}</a>
              ),
            )}
          </nav>
          <MobileMenu items={NAV} orderHref="#unidades" />
        </div>
      </header>

      <main id="conteudo">
        <section id="inicio" className="fp-hero">
          <Mandala className="fp-mandala" />
          <div className="fp-hero-inner">
            <p className="fp-eyebrow">Pizzaria em Teresina · desde 2017</p>
            <h1>Convivência em<br />volta da pizza.</h1>
            <p className="fp-sub">
              Pizzas artesanais para dividir em uma das nossas quatro unidades em Teresina ou pedir por delivery.
            </p>
            <div className="fp-cta">
              <a className="fp-btn fp-btn-cream" href={CARDAPIO} target="_blank" rel="noopener noreferrer">Ver cardápio<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
              <a className="fp-btn fp-btn-ghost" href="#unidades">Escolher unidade</a>
            </div>
          </div>
          <Image className="fp-hero-photo" src="/fp/hero-pizza-foto.webp" alt="" width={1122} height={1402} preload unoptimized />
        </section>

        <div className="fp-band" aria-hidden="true">
          <div className="fp-band-track">
            {Array.from({ length: 2 }, (_, k) => (
              <span key={k}>
                Tradição, qualidade e pizza de verdade <i /> Forno Paulista <i /> Tradição, qualidade e pizza de verdade <i /> Forno Paulista <i />
              </span>
            ))}
          </div>
        </div>

        <section className="fp-award" aria-labelledby="award-titulo">
          <div className="fp-award-inner">
            <SuperBadge className="fp-badge" />
            <div>
              <p className="fp-eyebrow">Reconhecimento</p>
              <h2 id="award-titulo">Super Restaurante iFood.</h2>
              <p className="fp-award-text">
                Uma pizzaria reconhecida por quem pede, por quem prova e por quem vota.
              </p>
            </div>
          </div>
          <ul className="fp-prizes">
            {premios.map((p) => (
              <li key={p.t} className="fp-prize">
                <div className={`fp-prize-art${p.art === "masters" ? " is-logo" : ""}`}>
                  {p.art === "piaui" && <MedalPiaui />}
                  {p.art === "top5" && <Image src="/fp/medalha-top5.webp" alt="Medalha: entre as Top 5 maiores do Nordeste, segundo o iFood" width={1072} height={1225} loading="lazy" unoptimized />}
                  {p.art === "masters" && <Image src="/fp/pizza-masters.png" alt="Pizza Masters + iFood" width={364} height={334} loading="lazy" unoptimized />}
                </div>
                <div className="fp-prize-body">
                  <span className="fp-prize-k">{p.k}</span>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="historia" className="fp-hist" aria-labelledby="hist-titulo">
          <span className="fp-hist-mark" aria-hidden="true">2017</span>
          <div className="fp-hist-inner">
            <div className="fp-hist-collage">
              <Image className="fp-hist-photo" src="/fp/foto-fumaca.jpg" alt="Pizza artesanal fumegante, com uma fatia sendo levantada por mãos de luvas pretas" width={1331} height={2000} loading="lazy" unoptimized />
              <Image className="fp-hist-photo2" src="/fp/foto-queijo.jpg" alt="Pizza artesanal com queijo derretido sendo servida" width={1331} height={2000} loading="lazy" unoptimized />
              <svg className="fp-hist-seal" viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path id="hs" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
                  <mask id="hs-sym" style={{ maskType: "alpha" }}><image href="/fp/simbolo.png" x="36" y="34" width="48" height="52" preserveAspectRatio="xMidYMid meet" /></mask>
                </defs>
                <circle cx="60" cy="60" r="58" fill="#ef2c2e" />
                <text fontSize="11" fontWeight="700" letterSpacing="3.2" fill="#f5f1e9" fontFamily="var(--fp-sans)">{/* textLength = circunferência (2π·44): o texto fecha o círculo e os pontos ficam com o mesmo espaçamento */}<textPath href="#hs" textLength="276" lengthAdjust="spacing">FORNO PAULISTA · DESDE 2017 · PIZZARIA · </textPath></text>
                <rect x="36" y="34" width="48" height="52" fill="#f5f1e9" mask="url(#hs-sym)" />
              </svg>
            </div>
            <div className="fp-hist-body">
              <p className="fp-eyebrow fp-eyebrow-red">Nossa história</p>
              <p className="fp-date" aria-label="26 de julho de 2017">26.07.2017</p>
              <h2 id="hist-titulo">Nasceu com<br />uma proposta simples.</h2>
              <p className="fp-hist-text">
                No dia 26 de julho de 2017 nasceu a primeira unidade da Forno Paulista. A proposta era simples: oferecer pizzas artesanais com ingredientes de qualidade e sabores que Teresina ainda não conhecia.
              </p>
              <ul className="fp-facts">
                <li><strong>2017</strong><span>primeira unidade</span></li>
                <li><strong>4</strong><span>unidades em Teresina</span></li>
                <li><strong>1º</strong><span>lugar, melhor pizzaria de Teresina</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="fp-family" aria-labelledby="family-titulo">
          <div className="fp-family-bg" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <Image key={n} src={`/fp/familia-${n}.webp`} alt="" width={1600} height={1080} loading="lazy" unoptimized />
            ))}
          </div>
          <div className="fp-family-inner">
            <p className="fp-eyebrow">Em família</p>
            <h2 id="family-titulo">Toda comemoração pede pizza.</h2>
            <p className="fp-family-text">A Forno Paulista nasceu das comemorações em família, sempre em volta da pizza.</p>
          </div>
        </section>

        <section id="cardapio" className="fp-more" aria-labelledby="more-titulo">
          <div className="fp-more-inner">
            <div>
              <p className="fp-eyebrow">Cardápio</p>
              <h2 id="more-titulo">Muito além<br />da pizza.</h2>
              <p className="fp-more-text">
                A Forno Paulista não vende só pizzas: o cardápio é grande, para todo momento da mesa.
              </p>
              <ol className="fp-list">
                {cardapio.map((c) => (
                  <li key={c}>
                    <a href={CARDAPIO} target="_blank" rel="noopener noreferrer">
                      <span>{c}</span>
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
            {motion.length > 0 && (
              <div className="fp-motion" aria-hidden="true">
                {[motion[0], motion[2], motion[1]].filter(Boolean).map((f) => (
                  <video key={f} src={`/fp/motion/${f}`} autoPlay muted loop playsInline preload="metadata" />
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="marca" className="fp-marca" aria-labelledby="marca-titulo">
          <div className="fp-marca-inner has-motion">
            <div className="fp-selo" role="img" aria-label="Selo da Forno Paulista Pizzaria, 2017" />
            <div>
              <p className="fp-eyebrow fp-eyebrow-red">A marca</p>
              <h2 id="marca-titulo">Uma fatia que virou símbolo.</h2>
              <p className="fp-marca-text">
                Inspirado na fatia de pizza, o ícone traz a coroa da tradição e da qualidade, e faz alusão a um forno a lenha. Organização, simetria e movimento: um totem.
              </p>
            </div>
            <div className="fp-fotos">
              {fotos.map((f) => (
                <Image key={f.src} src={f.src} alt={f.alt} width={f.w} height={f.h} loading="lazy" unoptimized />
              ))}
            </div>
          </div>
          <ol className="fp-pilares">
            {pilares.map((p) => (
              <li key={p.n}>
                <span className="fp-num">{p.n}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="avaliacoes" className="fp-rev" aria-labelledby="rev-titulo">
          <RevFx id="avaliacoes" />
          <Mandala className="fp-mandala fp-rev-mandala" />
          <div className="fp-rev-head">
            <div className="fp-rev-intro">
              <p className="fp-eyebrow fp-rv" style={{ "--d": "0ms" } as React.CSSProperties}>Avaliações</p>
              <h2 id="rev-titulo" className="fp-rv" style={{ "--d": "80ms" } as React.CSSProperties}>Quem prova,<br />recomenda.</h2>
              <p className="fp-rev-total fp-rv" style={{ "--d": "160ms" } as React.CSSProperties}>
                <GoogleG />
                <span className="fp-rev-big"><CountUp to={totalAvals} /></span>
                <span className="fp-rev-cap">avaliações no Google,<br />somando as quatro unidades</span>
              </p>
            </div>
            <ul className="fp-rev-units" aria-label="Nota de cada unidade no Google">
              {unidades.map((u, i) => (
                <li key={u.slug} className="fp-rv" style={{ "--d": `${240 + i * 90}ms` } as React.CSSProperties}>
                  <a href={u.mapa} target="_blank" rel="noopener noreferrer" aria-label={`${u.nome}: nota ${u.nota} em ${fmt(u.avals)} avaliações no Google. Abrir no Google Maps`}>
                    <span className="fp-ring" style={{ "--p": parseFloat(u.nota.replace(",", ".")) / 5 } as React.CSSProperties}>
                      <svg viewBox="0 0 64 64" aria-hidden="true"><circle className="fp-ring-bg" cx="32" cy="32" r="27" /><circle className="fp-ring-fg" cx="32" cy="32" r="27" pathLength="1" /></svg>
                      <b>{u.nota}</b>
                    </span>
                    <span className="fp-rev-un"><strong>{u.nome}</strong><small>{fmt(u.avals)} avaliações</small></span>
                    <Out />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="fp-rev-rows">
            <div className="fp-rev-marquee">
              {[0, 1].map((k) => (
                <ul key={k} className="fp-rev-track" {...(k ? { "aria-hidden": true } : { "aria-label": "Avaliações de clientes no Google" })}>
                  {avaliacoes.map((r) => (
                    <li key={r.nome} className="fp-rev-card">
                      <a className="fp-rev-link" href={r.link} target="_blank" rel="noopener noreferrer" aria-label={`Ver a avaliação de ${r.nome} no Google`} {...(k ? { tabIndex: -1 } : {})} />
                      <span className="fp-rev-quote" aria-hidden="true">&ldquo;</span>
                      <div className="fp-rev-top">
                        <div className="fp-rev-stars" role="img" aria-label="5 estrelas">
                          {[0, 1, 2, 3, 4].map((n) => <span key={n} style={{ "--i": n } as React.CSSProperties}>★</span>)}
                        </div>
                        <GoogleG />
                      </div>
                      <p className="fp-rev-text">{r.texto}</p>
                      <div className="fp-rev-by">
                        <span className="fp-rev-av" aria-hidden="true">{r.nome[0]}</span>
                        <span><strong>{r.nome}</strong><small>Forno Paulista {r.unidade}</small></span>
                      </div>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        <section id="unidades" className="fp-units" aria-labelledby="unidades-titulo">
          <div className="fp-units-inner">
            <p className="fp-eyebrow">Onde estamos</p>
            <h2 id="unidades-titulo">Escolha sua unidade.</h2>
            <ul className="fp-grid">
              {unidades.map((u) => {
                const contato = contatoLink(u);
                return (
                  <li key={u.slug} className="fp-card">
                    <div className="fp-card-head"><h3>{u.nome}</h3>{u.kids && <Kids />}</div>
                    <p className="fp-addr">{u.endereco}</p>
                    {u.horario && <p className="fp-meta">Horário: {u.horario}</p>}
                    {u.servicos && <p className="fp-meta">{u.servicos}</p>}
                    <div className="fp-card-links">
                      <a className="fp-btn fp-btn--md fp-btn-red" href={pedido(u.slug)} target="_blank" rel="noopener noreferrer" aria-label={`Fazer pedido na unidade ${u.nome}`}><Cart />Fazer pedido</a>
                      <a className="fp-link" href={u.mapa} target="_blank" rel="noopener noreferrer" aria-label={`Ver a unidade ${u.nome} no mapa`}>Ver no mapa<Out /></a>
                      {contato && <a className="fp-link" href={contato.href} target="_blank" rel="noopener noreferrer" aria-label={`${contato.label} da unidade ${u.nome}`}>{contato.wa && <WhatsApp />}{contato.label}<Out /></a>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="fp-menu" aria-labelledby="menu-titulo">
          <Mandala className="fp-mandala fp-menu-mandala" />
          <div className="fp-menu-inner">
            <div className="fp-menu-copy">
              <p className="fp-eyebrow">Cardápio digital</p>
              <h2 id="menu-titulo">Prefere escolher antes?</h2>
              <p>No cardápio digital da Forno Paulista, você pode explorar os sabores, conferir os preços e aproveitar as promoções e os cupons disponíveis.</p>
              <a className="fp-btn fp-btn-red" href={CARDAPIO} target="_blank" rel="noopener noreferrer">Ver cardápio online<Out /></a>
            </div>
            <div className="fp-menu-stage" aria-hidden="true">
              <span className="fp-menu-disc" />
              <Image className="fp-menu-phone fp-menu-phone-1" src="/fp/app-inicio.webp" alt="" width={640} height={1138} loading="lazy" unoptimized />
              <Image className="fp-menu-phone fp-menu-phone-2" src="/fp/app-cardapio.webp" alt="" width={640} height={1138} loading="lazy" unoptimized />
            </div>
          </div>
        </section>

        <a className="fp-band fp-band--insta" href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Nos siga no Instagram: @fornopaulista (abre em outra página)">
          <div className="fp-band-track" aria-hidden="true">
            {Array.from({ length: 2 }, (_, k) => (
              <span key={k}>
                Nos siga no Instagram <i /> @fornopaulista <i /> Nos siga no Instagram <i /> @fornopaulista <i /> Nos siga no Instagram <i /> @fornopaulista <i />
              </span>
            ))}
          </div>
        </a>

        <section id="reservas" className="fp-res" aria-labelledby="res-titulo">
          <div className="fp-res-inner">
            <div className="fp-res-copy">
              <p className="fp-eyebrow">Reservas</p>
              <h2 id="res-titulo">Reserve sua mesa.</h2>
              <p>Aniversário, encontro da família ou aquela pizza com os amigos: escolha a unidade, o número de pessoas, a data e o horário. A gente confirma pelo WhatsApp.</p>
            </div>
            {/* Reservas centralizadas no WhatsApp de eventos/reservas (+55 86 9819-4974) */}
            <Reserva unidades={unidades.map((u) => ({ nome: u.nome, whatsapp: "558698194974" }))} />
          </div>
        </section>
      </main>

      <footer className="fp-foot">
        <div className="fp-foot-row">
          <span className="fp-logo-mask fp-logo-foot" role="img" aria-label="Forno Paulista Pizzaria" />
          <nav aria-label="Rodapé">
            <a href="#inicio">Início</a>
            <a href="#marca">A marca</a>
            <a href="#unidades">Unidades</a>
            <a href={CARDAPIO} target="_blank" rel="noopener noreferrer">Cardápio</a>
            <Link href="/">Grupo Forno</Link>
            {INSTAGRAM && <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>}
          </nav>
        </div>
        <ul className="fp-foot-units" aria-label="Unidades">
          {unidades.map((u) => (
            <li key={u.slug}>
              <strong>{u.nome}</strong>
              <span>{u.endereco}</span>
            </li>
          ))}
        </ul>
        <p className="fp-copy">
          Forno Paulista Pizzaria é uma marca do Grupo Forno · © <Year /> Grupo Forno. Todos os direitos reservados.
        </p>
      </footer>

      <ScrollFx />
      <OrderBar orderHref="#unidades" menuHref={CARDAPIO} />
    </div>
  );
}
