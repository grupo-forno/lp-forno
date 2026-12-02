import Image from "next/image";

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
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>
      <header className="top">
        <a href="#inicio" aria-label="Grupo Forno, início">
          <Image src="/brand/grupo-forno-logo.svg" alt="Grupo Forno" width={955} height={162} className="logo" priority />
        </a>
        <nav aria-label="Principal">
          <a href="#origem">Origem</a>
          <a href="#marcas">Marcas</a>
          <a href="#gestao">Gestão</a>
        </nav>
      </header>

      <main id="conteudo">
        {/* 1. Abertura */}
        <section id="inicio" className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1 className="rise">
                Construímos hoje o mercado do <em>amanhã</em>
              </h1>
              <p className="lead rise">
                Somos uma holding de origem piauiense. Reunimos equipes, áreas de gestão e processos para apoiar o crescimento das nossas marcas.
              </p>
              <a className="btn rise" href="#marcas">Conheça nossas marcas</a>
            </div>
            <div className="hero-mark" aria-hidden="true">
              <img src="/brand/grupo-forno-simbolo.svg" alt="" />
            </div>
          </div>
        </section>

        {/* 2. Nossa origem */}
        <section id="origem" className="origem">
          <div className="origem-grid">
            <p className="eyebrow">Nossa origem</p>
            <h2>
              Tudo começou em <span className="nowrap">um forno.</span>
            </h2>
            <div className="origem-text">
              <p>
                O Grupo Forno nasceu da Forno Paulista Pizzaria. A experiência de operar e expandir a pizzaria mostrou o valor de uma gestão estruturada.
              </p>
              <p>
                Hoje, essa estrutura se tornou uma holding que apoia o crescimento de todas as marcas do grupo.
              </p>
            </div>
            <div className="origem-graphic" aria-hidden="true">
              <span className="stripes" />
              <span className="from">Forno Paulista</span>
              <span className="arrow" />
              <span className="to">Grupo Forno</span>
            </div>
          </div>
        </section>

        {/* 3. Nossas marcas */}
        <section id="marcas" className="marcas" aria-labelledby="marcas-titulo">
          <div className="marcas-inner">
            <p className="eyebrow">Nossas marcas</p>
            <h2 id="marcas-titulo">Cada marca com sua identidade. Todas com o mesmo padrão.</h2>
            <div className="brands">
              <article className="brand brand-fp">
                <Image src="/brand/forno-paulista-logo-preto.svg" alt="Forno Paulista Pizzaria" width={753} height={176} />
                <p className="meta"><strong>4</strong> unidades em operação</p>
              </article>
              <article className="brand brand-ft">
                <Image src="/brand/forno-trattoria-logo-preto.png" alt="Forno Trattoria" width={387} height={237} />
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
          <img className="pilares-mark" src="/brand/grupo-forno-simbolo.svg" alt="" aria-hidden="true" />
        </section>
      </main>

      <footer className="foot">
        <div className="foot-grid">
          <Image src="/brand/grupo-forno-logo.svg" alt="Grupo Forno" width={955} height={162} className="logo" />
          <nav aria-label="Rodapé">
            <a href="#inicio">Início</a>
            <a href="#origem">Origem</a>
            <a href="#marcas">Marcas</a>
            <a href="#gestao">Gestão</a>
          </nav>
        </div>
        <p className="copy">© 2026 Grupo Forno</p>
      </footer>
    </>
  );
}
