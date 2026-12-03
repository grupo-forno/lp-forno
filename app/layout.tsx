import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

const title = "Grupo Forno | Holding de gastronomia do Piauí";
const description =
  "Conheça o Grupo Forno, holding de gastronomia do Piauí que reúne a Forno Paulista Pizzaria e a Forno Trattoria.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.grupofornopaulista.com"),
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "pt_BR", url: "/", siteName: "Grupo Forno", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={outfit.variable}>
      <body>{children}</body>
    </html>
  );
}
