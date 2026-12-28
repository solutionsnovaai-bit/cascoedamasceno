import type { Metadata, Viewport } from "next";
import "./globals.css";
import Casca from "@/components/Casca";
import Topo from "@/components/Topo";
import Rodape from "@/components/Rodape";
import Balao from "@/components/Balao";
import { advogadas, areas, site } from "@/lib/site";

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";
const descricao = "Advocacia penal, trabalhista e de família em São Paulo, com a Dra. Camila Casco e a Dra. Luana Damasceno.";
export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: "Casco & Damasceno Advogadas Associadas | Penal, Trabalhista e Família em São Paulo", template: "%s | Casco & Damasceno Advogadas Associadas" },
  description: descricao,
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "pt_BR", siteName: site.completo, title: site.completo, description: descricao, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icone.svg", apple: "/icone-180.png" },
};
export const viewport: Viewport = { themeColor: "#2a0710", width: "device-width", initialScale: 1, viewportFit: "cover" };

// antes da pintura: quem já viu a abertura nesta visita, ou pediu menos movimento, entra direto
const portao = `try{if(sessionStorage.getItem("cd-abre")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("sem-abre")}catch(e){}`;
const ficha = JSON.stringify({ "@context": "https://schema.org", "@type": "LegalService", name: site.completo, url: base, image: `${base}/og.jpg`, logo: `${base}/icone-180.png`, telephone: `+${site.whatsapp}`, areaServed: "São Paulo", knowsAbout: areas.map((a) => a.nome), employee: advogadas.map((a) => ({ "@type": "Person", name: a.curto, jobTitle: "Advogada", telephone: `+${a.numero}`, sameAs: `https://www.instagram.com/${a.instagram}/` })) });

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: portao }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ficha }} />
      </head>
      <body>
        <a className="pular" href="#conteudo">Pular para o conteúdo</a>
        <Casca>
          <Topo />
          <main id="conteudo">{children}</main>
          <Rodape />
          <Balao />
        </Casca>
        <noscript><style>{`.abre{display:none}.lin>span,.cap,.frases .fr,.frases .p{opacity:1!important;transform:none!important}`}</style></noscript>
      </body>
    </html>
  );
}
