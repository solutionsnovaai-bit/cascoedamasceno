import type { Metadata } from "next";
import { Portas, Proximo, Situacoes } from "@/components/Areas";
import { Linhas, Sobe } from "@/components/Mov";

export const metadata: Metadata = { title: "Atuação", description: "Direito Penal com a Dra. Camila Casco. Direito do Trabalho e de Família com a Dra. Luana Damasceno." };
export default function Atuacao() {
  return (
    <>
      <section className="capa vinho" data-tom="escuro"><Linhas as="h1" className="t1" espera linhas={["Três áreas,", "duas advogadas."]} /><Sobe espera atraso={0.4}><p className="corpo">Escolha o assunto. Cada página explica quando procurar, o que separar e quem atende.</p></Sobe></section>
      <Portas />
      <section className="creme faixa vao" data-tom="claro"><Linhas linhas={["O que", "aconteceu?"]} /><Situacoes /></section>
      <Proximo href="/contato" nome="Contato" foto="/fotos/telefone.webp" titulo="Contato" texto="Vamos conversar" pos="66% 50%" />
    </>
  );
}
