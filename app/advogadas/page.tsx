import type { Metadata } from "next";
import Botao from "@/components/Botao";
import { Foto, Linhas, Sobe } from "@/components/Mov";
import { Proximo } from "@/components/Areas";
import { Elo } from "@/components/Casca";
import { advogadas, areas, zap } from "@/lib/site";

export const metadata: Metadata = { title: "Advogadas", description: "Dra. Camila Casco, advogada penal, e Dra. Luana Damasceno, advogada trabalhista e de família, em São Paulo." };
export default function Advogadas() {
  return (
    <>
      <h1 className="sr">As advogadas da Casco & Damasceno</h1>
      {advogadas.map((a, i) => { const [p, ...r] = a.nome.replace("Dra. ", "").split(" "), ars = areas.filter((x) => x.quem === a.slug); return (
        <section key={a.slug} id={a.slug} className={`perfil ${i ? "inv linho" : "creme"}`} data-tom="claro">
          <div className="pf"><Foto src={a.foto} alt={a.alt} posicao="50% 22%" /></div>
          <div className="pt">
            <div><Linhas className="t2" linhas={[`Dra. ${p}`, r.join(" ")]} /><Sobe><p className="ar">{a.area}</p></Sobe></div>
            <Sobe><p className="t4" style={{ marginBottom: 22 }}>{a.resumo}</p>{a.texto.map((t) => <p key={t} className="corpo" style={{ marginBottom: "1em" }}>{t}</p>)}
              <dl className="fatos">{a.fatos.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <p className="links">{ars.map((x) => <Elo key={x.slug} className="elo" href={`/atuacao/${x.slug}`} nome={x.nome}>{x.titulo}</Elo>)}<a className="elo" href={`https://www.instagram.com/${a.instagram}/`} target="_blank" rel="noopener noreferrer">@{a.instagram}</a></p>
              <Botao href={zap(`Olá, ${a.nome}! Vim pelo site e gostaria de conversar.`, a.numero)}>Conversar com a {a.nome}</Botao></Sobe>
          </div>
        </section>); })}
      <section className="oab vinho" data-tom="escuro">
        <Foto src="/fotos/beca.webp" alt="Beca preta de advocacia dobrada, com faixa de cetim vinho" razao="auto" posicao="86% 50%" />
        <div className="oab-t faixa"><Linhas linhas={["Na OAB,", "lado a lado."]} /><Sobe className="corpo"><p>As duas atuam na Comissão de Direitos e Prerrogativas da OAB Penha de França: a Dra. Luana como presidente, a Dra. Camila como vice.</p><p>Prerrogativa não é privilégio. É o que permite à advogada entrar na delegacia, conversar com o cliente em sigilo e ver o processo.</p></Sobe></div>
      </section>
      <Proximo href="/contato" nome="Contato" foto="/fotos/telefone.webp" titulo="Contato" texto="Vamos conversar" pos="66% 50%" />
    </>
  );
}
