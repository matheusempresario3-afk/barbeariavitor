import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vitor-gomes-barbeiro.vercel.app"),
  title: "Vitor Gomes Barbeiro | Cortes masculinos em Araçatuba",
  description:
    "Cortes masculinos, degradê, corte social, corte infantil e acabamento em Araçatuba. Agende seu horário pelo WhatsApp com Vitor Gomes Barbeiro.",
  openGraph: {
    title: "Vitor Gomes Barbeiro",
    description:
      "Cortes modernos, degradês e acabamento de qualidade em Araçatuba.",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/images/portfolio/barbeiro-atendendo-01.webp",
        width: 1122,
        height: 1402,
        alt: "Vitor Gomes Barbeiro atendendo cliente"
      }
    ]
  }
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#060606"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
