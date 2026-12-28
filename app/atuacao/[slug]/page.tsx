import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Botao from "@/components/Botao";
import { Elo } from "@/components/Casca";
import Im from "@/components/Im";
import { Capa, Duvidas, Proximo } from "@/components/Areas";
import { Foto, Linhas, Sobe, Surge } from "@/components/Mov";
import { advogada, area, areas, zap } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => areas.map((a) => ({ slug: a.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { const a = area((await params).slug); return { title: a?.titulo, description: a ? `${a.resumo} Com a ${advogada(a.quem).nome}, em São Paulo.` : undefined }; }

export default async function PaginaArea({ params }: P) {
  const { slug } = await params, a = area(slug); if (!a) notFound();
  const q = advogada(a.quem), i = areas.indexOf(a), prox = areas[(i + 1) % areas.length], fala = zap(`Olá, ${q.nome}! Vim pelo site e gostaria de conversar sobre ${a.titulo}.`, q.numero), tons = [["vinho", "linho"], ["bordo", "linho"], ["vinho", "linho"]][i];
  const faq = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.duvidas.map((d) => ({ "@type": "Question", name: d.p, acceptedAnswer: { "@type": "Answer", text: d.r } })) });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faq }} />
      <Capa foto={a.foto} alt={a.alt} pos={a.pos}
        cima={<><Linhas as="h1" className="t1" espera linhas={a.titulo === "Direito do Trabalho" ? ["Direito do", "Trabalho"] : a.titulo === "Direito de Família" ? ["Direito de", "Família"] : ["Direito", "Penal"]} /><Sobe espera atraso={0.35}><p className="corpo">{a.resumo}</p><p className="fa-quem">Com a {q.nome}</p></Sobe></>}
        baixo={<p className="t2">{a.chamada}</p>} />

      <section className={`manifesto ${tons[0]} faixa vao`} data-tom="escuro"><Surge texto={a.abertura} /></section>

      <section className="creme faixa vao" data-tom="claro">
        <Linhas linhas={["Quando", "procurar"]} />
        <div className={`grupos${a.grupos.length > 1 ? " dois" : ""}`}>{a.grupos.map((g, k) => <div key={k}>{g.nome ? <h3 className="ar">{g.nome}</h3> : null}<ul className="casos">{g.itens.map((x) => <li key={x.nome}><h4 className="t3">{x.nome}</h4><p className="corpo">{x.texto}</p></li>)}</ul></div>)}</div>
      </section>

      {a.agora ? (
        <section className="bordo faixa vao" data-tom="escuro">
          <div className="duas"><Linhas linhas={a.agora.titulo} /><Sobe><p className="corpo">{a.agora.texto}</p></Sobe></div>
          <Sobe><ul className="agora">{a.agora.itens.map((x) => <li key={x.nome}><h3 className="t3">{x.nome}</h3><p className="corpo">{x.texto}</p><a className="elo" href={x.href} target="_blank" rel="noopener noreferrer">{x.fonte}</a></li>)}</ul></Sobe>
        </section>) : null}

      <section className={`${tons[1]} faixa vao`} data-tom="claro">
        <div className="conduz">
          <Foto src={a.detalhe} alt={a.detalheAlt} razao="4 / 5" posicao={a.detalhePos} />
          <div><Linhas linhas={["Como o caso", "anda"]} /><ol className="frentes">{a.frentes.map((f) => <li key={f.nome}><h3 className="t4">{f.nome}</h3><p className="corpo">{f.texto}</p></li>)}</ol></div>
        </div>
      </section>

      <section className="creme faixa vao" data-tom="claro">
        <div className="duas topo-a"><Linhas linhas={["O que separar", "para a conversa"]} /><Sobe><ul className="separa">{a.separe.map((s) => <li key={s}>{s}</li>)}</ul><p className="corpo" style={{ marginTop: 26 }}>Não achou tudo? Pode chamar assim mesmo.</p></Sobe></div>
      </section>

      <section className="linho faixa vao" data-tom="claro">
        <div className="duas topo-a"><Linhas linhas={["Dúvidas", "comuns"]} /><Duvidas itens={a.duvidas} /></div>
      </section>

      <section className="vinho faixa vao" data-tom="escuro">
        <div className="quem"><Elo href={`/advogadas#${q.slug}`} nome="Advogadas" className="rosto"><Im src={q.foto} alt={q.alt} sizes="(max-width: 860px) 70vw, 36vw" /></Elo>
          <div><Linhas linhas={q.nome.split(" ").length > 2 ? [q.nome.split(" ").slice(0, 2).join(" "), q.nome.split(" ").slice(2).join(" ")] : [q.nome]} /><Sobe><p className="corpo">{q.texto[0]}</p><div className="botoes"><Botao tipo="claro" href={fala}>Falar sobre {a.nome === "Penal" ? "um caso penal" : a.nome === "Família" ? "família" : "trabalho"}</Botao><Botao tipo="fio" href={`/advogadas#${q.slug}`} nome="Advogadas">Conhecer a advogada</Botao></div></Sobe></div></div>
      </section>
      <Proximo href={`/atuacao/${prox.slug}`} nome={prox.nome} foto={prox.foto} pos={prox.pos} titulo={prox.nome} texto="Veja também" />
    </>
  );
}
