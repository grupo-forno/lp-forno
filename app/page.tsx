import Image from "next/image";
import { MarcasReveal } from "./marcas-reveal";
import { FadingRays } from "./fading-rays";
import { Footer } from "./footer";
import Link from "next/link";
import { Navbar } from "./navbar";
import { OrigemRays } from "./origem-rays";

const SITE = "https://www.grupofornopaulista.com";
const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Grupo Forno",
  url: `${SITE}/`,
  logo: `${SITE}/brand/grupo-forno-logo.svg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. João XXIII, 4651, Santa Isabel",
    addressLocality: "Teresina",
    addressRegion: "PI",
    postalCode: "64053-010",
    addressCountry: "BR",
  },
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: "unidade.cd@grupofornopaulista.com", availableLanguage: "pt-BR" },
};

const gestao = [
  { t: "Equipes", d: "Pessoas treinadas no mesmo padrão sustentam a qualidade em cada unidade, da cozinha ao atendimento." },
  { t: "Áreas de gestão", d: "Áreas compartilhadas cuidam da administração do grupo para que cada operação concentre sua energia no cliente." },
  { t: "Processos", d: "Rotinas documentadas e acompanhadas por dados tornam cada abertura mais previsível que a anterior." },
];

const pilares = [
  { t: "Solidez e visão de longo prazo", d: "Negócios estruturados para durar décadas. O crescimento é consequência de estrutura, não de impulso." },
  { t: "Governança acessível", d: "Dados, processos e método, explicados com clareza. A excelência não é um evento, é um método." },
  { t: "Proximidade profissional", d: "Relações humanas e éticas, com a disciplina de uma holding. Ser próximo amplia a confiança." },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>
      <Navbar />
      <MarcasReveal />

      <main id="conteudo">
        {/* 1. Abertura */}
        <section id="inicio" className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker rise">Holding de origem piauiense</p>
              <h1 className="rise">
                Construímos hoje o mercado do <em>amanhã</em>
              </h1>
              <p className="lead rise">
                Somos uma holding de origem piauiense. Reunimos equipes, áreas de gestão e processos para apoiar o crescimento das nossas marcas.
              </p>
              <a className="btn rise" href="#marcas">Conheça nossas marcas</a>
            </div>
            <div className="hero-mark" aria-hidden="true">
              <img src="/brand/grupo-forno-simbolo.svg" alt="" width={273} height={160} />
            </div>
          </div>
        </section>

        {/* 2. Nossa origem */}
        <section id="origem" className="origem" aria-labelledby="origem-titulo">
          <div className="origem-inner">
            <p className="origem-year">2017</p>
            <h2 id="origem-titulo">Foi na Forno Paulista que tudo começou.</h2>
            <p className="origem-text">
              A Forno Paulista Pizzaria abriu em 2017 e hoje conta com quatro unidades em operação. Da experiência de expandir a pizzaria nasceu o Grupo Forno, a holding piauiense que hoje reúne a Forno Paulista e a Forno Trattoria.
            </p>
            <p className="origem-link">
              <span className="ol-name">Forno Paulista Pizzaria</span>
              <span className="ol-dash" aria-hidden="true" />
              <span className="ol-mid">deu origem ao</span>
              <span className="ol-dash" aria-hidden="true" />
              <span className="ol-name ol-strong">Grupo Forno</span>
            </p>
          </div>
          <OrigemRays />
        </section>

        {/* 3. Nossas marcas */}
        <section id="marcas" className="marcas" aria-labelledby="marcas-titulo">
          <div className="marcas-inner">
            <p className="eyebrow">Nossas marcas</p>
            <h2 id="marcas-titulo">Cada marca com sua identidade. Todas com o mesmo padrão.</h2>
            <div className="brands">
              <article className="brand brand-fp">
                <Link href="/fornopaulista" className="brand-go" aria-label="Conheça a Forno Paulista Pizzaria">
                  <span className="brand-go-chip" aria-hidden="true">
                    <span className="brand-go-text">Conheça a pizzaria</span>
                    <span className="brand-go-box">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square"><path d="M7 17 17 7M8 7h9v9" /></svg>
                    </span>
                  </span>
                </Link>
                <div className="brand-logo"><Image src="/brand/forno-paulista-logo-preto.svg" alt="Forno Paulista Pizzaria" width={753} height={176} /></div>
                <p className="meta"><strong>4</strong> unidades em operação</p>
              </article>
              <article className="brand brand-ft">
                <Link href="/fornotrattoria" className="brand-go" aria-label="Conheça a Forno Trattoria">
                  <span className="brand-go-chip" aria-hidden="true">
                    <span className="brand-go-text">Conheça a trattoria</span>
                    <span className="brand-go-box">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square"><path d="M7 17 17 7M8 7h9v9" /></svg>
                    </span>
                  </span>
                </Link>
                <div className="brand-logo"><Image src="/brand/forno-trattoria-logo-preto-recorte.png" alt="Forno Trattoria" width={363} height={214} /></div>
                <p className="meta"><span className="soon">Em breve</span> A próxima abertura do grupo</p>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Gestão, método e operação */}
        <section id="gestao" className="gestao">
          <div className="gestao-inner">
            <p className="eyebrow">Como trabalhamos</p>
            <h2>Gestão, método e operação</h2>
            <ol className="gestao-list">
              {gestao.map((g, i) => (
                <li key={g.t}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{g.t}</h3>
                  <p>{g.d}</p>
                </li>
              ))}
            </ol>
            <p className="gestao-cd">No Piauí, o Grupo Forno conta com um centro de distribuição que dá suporte às suas operações.</p>
          </div>
        </section>

        {/* 5. Pilares */}
        <section id="pilares" className="pilares">
          <div className="pilares-inner">
            <h2>O que orienta nosso trabalho</h2>
            <ul>
              {pilares.map((p) => (
                <li key={p.t}>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <FadingRays className="pilares-mark" />
        </section>
      </main>

      <Footer />
    </>
  );
}
