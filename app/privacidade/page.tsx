import type { Metadata } from "next";
import Link from "next/link";
import { Year } from "../footer";
import "../fornotrattoria/ft.css";

export const metadata: Metadata = {
  title: "Política de privacidade | Grupo Forno",
  description: "Como o Grupo Forno trata dados pessoais neste site, conforme a LGPD (Lei 13.709/2018).",
  alternates: { canonical: "https://www.grupofornopaulista.com/privacidade" },
  robots: { index: true, follow: true },
};

// TODO(jurídico): revisar o texto e incluir razão social, CNPJ e o canal oficial do encarregado (DPO) antes de publicar.
const EMAIL = "unidade.cd@grupofornopaulista.com";

export default function Privacidade() {
  return (
    <div className="ft ft-legal">
      <main>
        <Link className="ft-back" href="/">← Grupo Forno</Link>
        <h1>Política de privacidade</h1>
        <p className="ft-legal-date">Atualizada em dezembro de 2026.</p>
        <p>Este site apresenta o Grupo Forno e suas marcas (Forno Paulista Pizzaria e Forno Trattoria). Tratamos dados pessoais conforme a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).</p>
        <h2>Quais dados coletamos</h2>
        <p>O site não possui cadastro nem login. Não coletamos dados pessoais diretamente por formulários próprios. Ao usar o formulário de reservas, as informações que você preenche (unidade, número de pessoas, data e horário) são usadas apenas para montar uma mensagem que você mesmo envia pelo WhatsApp. Elas não ficam armazenadas por nós neste site.</p>
        <h2>Serviços de terceiros</h2>
        <p>Algumas páginas incorporam serviços externos, como Google Maps, e links para WhatsApp, Instagram, iFood e para o cardápio digital. Esses serviços podem coletar dados conforme suas próprias políticas de privacidade, que recomendamos consultar.</p>
        <h2>Seus direitos</h2>
        <p>Você pode solicitar confirmação de tratamento, acesso, correção, anonimização, portabilidade ou eliminação de dados, e revogar consentimentos, nos termos do art. 18 da LGPD.</p>
        <h2>Contato</h2>
        <p>Para qualquer solicitação sobre privacidade, escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        <p className="ft-legal-date">© <Year /> Grupo Forno.</p>
      </main>
    </div>
  );
}
