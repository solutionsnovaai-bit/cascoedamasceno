/* eslint-disable @next/next/no-img-element */
import { advogadas, menu, site, zap } from "@/lib/site";
import { Elo } from "./Casca";
import Assinatura from "./Assinatura";

export default function Rodape() {
  return (
    <footer className="rodape vinho faixa" data-tom="escuro">
      <div className="cols">
        <div className="r-ad">{advogadas.map((a) => (
          <div key={a.slug}><h2>{a.nome}</h2><p>{a.area}</p>
            <a className="elo" href={zap(`Olá, ${a.nome}! Vim pelo site e gostaria de conversar.`, a.numero)} target="_blank" rel="noopener noreferrer">{a.numeroLabel}</a>
            <a className="elo" href={`https://www.instagram.com/${a.instagram}/`} target="_blank" rel="noopener noreferrer">@{a.instagram}</a></div>))}</div>
        <nav aria-label="Páginas"><ul>{[{ href: "/", label: "Início" }, ...menu].map((m) => <li key={m.href}><Elo href={m.href} nome={m.label}>{m.label}</Elo></li>)}</ul></nav>
      </div>
      <Assinatura />
      <div className="fecho"><span>{site.completo}. {site.regiao}.</span><span>Conteúdo informativo. Imagens ilustrativas.</span>
        <a className="credito" href="https://www.instagram.com/nova.ai.solutions/" target="_blank" rel="noopener noreferrer">Desenvolvido por <img src="/credito.webp" alt="" width={28} height={26} loading="lazy" /> Nova Solutions</a></div>
    </footer>
  );
}
