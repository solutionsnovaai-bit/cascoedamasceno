import type { Metadata } from "next";
import Botao from "@/components/Botao";
import { Linhas, Sobe } from "@/components/Mov";
/* eslint-disable @next/next/no-img-element */

export const metadata: Metadata = { title: "A marca", description: "Logo, cores, texturas e letra da Casco & Damasceno.", robots: { index: false } };
const arquivos = [["Logo bordô", "logo"], ["Logo claro", "logo-claro"], ["Símbolo bordô", "simbolo"], ["Símbolo claro", "simbolo-claro"]];
export default function Marca() {
  return (
    <>
      <h1 className="sr">A marca Casco & Damasceno</h1>
      <div className="folha-m creme" data-tom="claro" style={{ paddingTop: 92 }}><img src="/marca/folha.webp" alt="Folha da marca: logo sobre papel, couro, lacre, porcelana, cartões e linho, com a paleta de cores, as texturas e a letra Cormorant Garamond" width={2400} height={3080} fetchPriority="high" /></div>
      <section className="creme faixa vao" data-tom="claro">
        <Linhas linhas={["Arquivos do logo"]} />
        <Sobe><ul className="arq">{arquivos.map(([n, f]) => <li key={f}><span className="t4">{n}</span><a className="elo" href={`/marca/casco-damasceno-${f}.svg`} download>Baixar SVG</a></li>)}</ul>
          <div className="botoes" style={{ marginTop: 40 }}><a className="bt" href="/marca/casco-damasceno-folha-da-marca.jpg" download><span>Baixar a folha</span></a><Botao href="/" tipo="fio" nome="Casco & Damasceno">Voltar ao site</Botao></div></Sobe>
      </section>
    </>
  );
}
