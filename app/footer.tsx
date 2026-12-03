import Image from "next/image";

// Ano corrente, guardado em cache (compatível com cacheComponents).
export async function Year() {
  "use cache";
  return new Date().getFullYear();
}

// home: "" na página inicial; "/" nas demais páginas, para os atalhos voltarem às seções da home.
export function Footer({ home = "" }: { home?: string }) {
  return (
    <footer className="foot">
        <div className="foot-grid">
          <Image src="/brand/grupo-forno-logo.svg" alt="Grupo Forno" width={955} height={162} className="logo" />
          <nav aria-label="Rodapé">
            <a href={`${home}#inicio`}>Início</a>
            <a href={`${home}#origem`}>Origem</a>
            <a href={`${home}#marcas`}>Marcas</a>
            <a href={`${home}#gestao`}>Gestão</a>
          </nav>
        </div>
        <div className="foot-contact">
          <address>
            <p className="fc-title">Sede e centro de distribuição</p>
            <p>
              Av. João XXIII, 4651 · Santa Isabel<br />
              Teresina · PI · 64053-010
            </p>
            <p>
              <a href="https://maps.app.goo.gl/g776jmK4B1W5pbGD9" target="_blank" rel="noopener noreferrer">Ver no mapa</a>
              <span aria-hidden="true"> · </span>
              <a href="mailto:unidade.cd@grupofornopaulista.com">unidade.cd@grupofornopaulista.com</a>
            </p>
          </address>
          <iframe
            className="fc-map"
            title="Mapa: sede e centro de distribuição do Grupo Forno, Teresina"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3974.1472471776638!2d-42.7574286!3d-5.079871099999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x78e3b9a607522b5%3A0xf0fdadd8e1df52c2!2sCD%20GRUPO%20FORNO!5e0!3m2!1spt-BR!2sbr!4v1796299874200!5m2!1spt-BR!2sbr"
            width="600"
            height="300"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className="copy">
          <p>Grupo Forno · Piauí, Brasil</p>
          <p>© <Year /> Grupo Forno. Todos os direitos reservados.</p>
        </div>
    </footer>
  );
}
