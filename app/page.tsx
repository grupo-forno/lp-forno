import Image from "next/image";
import { Reveal } from "./reveal";

// Foto da seção Gestão: horizontal 3:2, mín. 1800 × 1200 px, enquadramento lateral de cozinha de pizzaria.
// Quando houver arquivo licenciado, defina por exemplo { src: "/fotos/gestao.jpg", alt: "..." }.
const GESTAO_FOTO: { src: string; alt: string } | null = null;

const gestao = [
  { t: "Equipes", d: "Pessoas treinadas no mesmo padrão em todas as unidades." },
  { t: "Áreas de gestão", d: "Estruturas compartilhadas que liberam cada operação para cuidar do cliente." },
  { t: "Processos", d: "Rotinas documentadas e acompanhadas por dados." },
];

const pilares = [
  { t: "Solidez e visão de longo prazo", d: "Crescimento como consequência de estrutura, não de impulso." },
  { t: "Governança acessível", d: "A excelência não é um evento, é um método." },
  { t: "Proximidade profissional", d: "Ser próximo não reduz a autoridade; amplia a confiança." },
];

export default function Home() {
  return (
    <>
      <Reveal />
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>
      <header className="top">
        <div className="wrap top-inner">
          <a href="#inicio" aria-label="Grupo Forno, início">
            <Image src="/brand/grupo-forno-logo.svg" alt="Grupo Forno" width={955} height={162} className="logo" priority />
          </a>
          <nav aria-label="Principal">
            <a href="#origem">Origem</a>
            <a href="#marcas">Marcas</a>
            <a href="#gestao">Gestão</a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        {/* 1. Abertura */}
        <section id="inicio" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 className="rise">
                Construímos hoje o mercado <span className="nowrap">do <em>amanhã</em></span>
              </h1>
              <p className="lead rise">
                Somos uma holding de origem piauiense. Reunimos equipes, áreas de gestão e processos para apoiar o crescimento das nossas marcas.
              </p>
              <a className="btn rise" href="#marcas">
                Conheça nossas marcas <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>
            <div className="hero-mark" aria-hidden="true">
              <img src="/brand/grupo-forno-simbolo.svg" alt="" width={273} height={160} />
            </div>
          </div>
        </section>

        {/* 2. Nossa origem */}
        <section id="origem" className="origem">
          <div className="wrap origem-grid">
            <div className="origem-copy">
              <p className="eyebrow">Nossa origem</p>
              <h2>Tudo começou em <span className="nowrap">um forno.</span></h2>
              <p className="origem-text">
                O Grupo Forno nasceu da Forno Paulista Pizzaria. A experiência de operar e expandir as unidades da pizzaria deu origem a uma estrutura de gestão própria, que hoje apoia o crescimento de todas as marcas do grupo.
              </p>
            </div>
            <div className="lineage" data-reveal aria-hidden="true">
              <span className="lineage-from">Forno Paulista Pizzaria</span>
              <svg className="lineage-line" viewBox="0 0 200 120" preserveAspectRatio="none">
                <path pathLength={1} d="M2 2 V60 Q2 118 60 118 H198" />
              </svg>
              <span className="lineage-to">
                <img src="/brand/grupo-forno-simbolo.svg" alt="" width={273} height={160} />
                Grupo Forno
              </span>
            </div>
          </div>
        </section>

        {/* 3. Marcas */}
        <section id="marcas" className="marcas" data-reveal aria-labelledby="marcas-titulo">
          <div className="wrap">
            <h2 id="marcas-titulo">As marcas do Grupo Forno</h2>
            <div className="brands">
              <article className="brand brand-fp">
                <Image src="/brand/forno-paulista-logo-preto.svg" alt="Forno Paulista Pizzaria" width={753} height={176} />
                <p className="meta"><strong>4</strong> unidades em operação</p>
              </article>
              <article className="brand brand-ft">
                <Image src="/brand/forno-trattoria-logo-preto.png" alt="Forno Trattoria" width={387} height={237} />
                <p className="meta"><span className="soon">Em breve</span></p>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Gestão, método e operação */}
        <section id="gestao" className="gestao">
          <div className="wrap gestao-grid">
            <figure className="gestao-media" data-reveal>
              {GESTAO_FOTO ? (
                <Image src={GESTAO_FOTO.src} alt={GESTAO_FOTO.alt} fill sizes="(max-width: 860px) 100vw, 55vw" />
              ) : (
                <img className="gestao-symbol" src="/brand/grupo-forno-simbolo.svg" alt="" aria-hidden="true" />
              )}
            </figure>
            <div className="gestao-copy">
              <p className="eyebrow">Como trabalhamos</p>
              <h2>Gestão, método e operação</h2>
              <p className="gestao-intro">A estrutura do grupo trabalha nos bastidores para que cada marca concentre sua energia na operação.</p>
              <ul className="gestao-list">
                {gestao.map((g) => (
                  <li key={g.t}><strong>{g.t}.</strong> {g.d}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Pilares */}
        <section className="pilares" aria-labelledby="pilares-titulo">
          <div className="wrap pilares-inner">
            <h2 id="pilares-titulo">O que orienta nosso trabalho</h2>
            <ul>
              {pilares.map((p) => (
                <li key={p.t}>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="foot">
        <img className="foot-mark" src="/brand/grupo-forno-simbolo.svg" alt="" aria-hidden="true" width={273} height={160} />
        <div className="wrap foot-grid">
          <Image src="/brand/grupo-forno-logo.svg" alt="Grupo Forno" width={955} height={162} className="logo" />
          <nav aria-label="Rodapé">
            <a href="#inicio">Início</a>
            <a href="#origem">Origem</a>
            <a href="#marcas">Marcas</a>
            <a href="#gestao">Gestão</a>
          </nav>
        </div>
        <p className="wrap copy">© 2026 Grupo Forno</p>
      </footer>
    </>
  );
}
