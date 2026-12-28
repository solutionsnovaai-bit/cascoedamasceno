import type { Metadata } from "next";
import { Elo } from "@/components/Casca";
import Im from "@/components/Im";
import { Linhas, Sobe } from "@/components/Mov";
import { advogadas, areas, zap } from "@/lib/site";

export const metadata: Metadata = { title: "Contato", description: "Fale pelo WhatsApp com a Dra. Camila Casco (penal) ou com a Dra. Luana Damasceno (trabalhista e família)." };
export default function Contato() {
  return (
    <>
      <section className="capa vinho" data-tom="escuro" data-livre>
        <div className="fundo"><Im src="/fotos/telefone.webp" alt="" pos="74% 50%" prio sizes="(orientation: portrait) 160vh, 100vw" /></div>
        <Linhas as="h1" className="t1" espera linhas={["Com quem você", "quer conversar?"]} />
      </section>
      <div className="falar" data-tom="claro">
        {advogadas.map((a, i) => (
          <a key={a.slug} className={i ? "linho" : "creme"} href={zap(`Olá, ${a.nome}! Vim pelo site e gostaria de conversar.`, a.numero)} target="_blank" rel="noopener noreferrer">
            <div><h2 className="t3">{a.nome}</h2><p>{a.area}</p></div>
            <div><p>WhatsApp</p><span className="num">{a.numeroLabel}</span></div>
          </a>))}
      </div>
      <section className="creme faixa vao" data-tom="claro">
        <Linhas linhas={["Se puder,", "separe antes"]} />
        <Sobe style={{ marginTop: "clamp(40px, 7vh, 80px)" }}><ul className="tres">{areas.map((a) => <li key={a.slug}><h3 className="t3">{a.nome}</h3><ul className="separa">{a.separe.slice(0, 5).map((t) => <li key={t}>{t}</li>)}</ul><Elo className="elo" href={`/atuacao/${a.slug}`} nome={a.nome}>Ver {a.titulo}</Elo></li>)}</ul></Sobe>
      </section>
    </>
  );
}
