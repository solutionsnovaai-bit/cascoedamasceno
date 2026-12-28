import Filme from "@/components/Filme";
import Dupla from "@/components/Dupla";
import Botao from "@/components/Botao";
import Nomao from "@/components/Nomao";
import { Elo } from "@/components/Casca";
import { Duvidas, Portas, Situacoes } from "@/components/Areas";
import { Cartaz, Foto, Linhas, Sobe } from "@/components/Mov";
import { Mural, Passos, Quem } from "@/components/Secoes";
import { advogadas, areas, zap } from "@/lib/site";
import quadros from "@/lib/quadros.json";

const d = (s: string, i: number) => { const a = areas.find((x) => x.slug === s)!; return { ...a.duvidas[i], href: `/atuacao/${s}`, area: a.nome }; };
const duvidas = [d("penal", 0), d("trabalhista", 0), d("familia", 0), d("penal", 3), d("trabalhista", 3), d("familia", 2)];

export default function Home() {
  return (
    <>
      <Filme base="/frames/xicara" total={quadros.xicara} frente={quadros.recorte} ritmo={quadros.ritmo} resposta={0.34} altura={290} folga={1.01} alt="Xícara de porcelana branca com o monograma CD sobre linho vinho, com sombra de folhas; a câmera se aproxima até entrar na letra"
        atras={<Nomao />}
        caps={[
          { de: 0, ate: 0.1, classe: "abertura", no: (<>
            <Linhas as="p" className="t3" espera atraso={0.5} linhas={["Toda defesa começa", "numa conversa."]} />
            <Sobe espera atraso={0.75} className="ab-lado"><p>Advocacia penal, trabalhista e de família em São Paulo.</p><Botao href="/contato" tipo="claro" nome="Contato">Marcar uma conversa</Botao></Sobe>
          </>) },
          { de: 0.17, ate: 0.43, classe: "cap2", no: <p className="t2">Sente.<br />Conte do<br />começo.</p> },
        ]} />

      <Cartaz frases={["Uma intimação.", "Uma demissão.", "Uma separação."]} fim="Cada uma pede quem conheça o assunto." />
      <Dupla />

      <section className="creme faixa portas-t" data-tom="claro">
        <div className="duas"><Linhas linhas={["Cada área com", "a sua advogada."]} /><Sobe className="corpo"><p>Camila é criminalista. Luana é trabalhista e familiarista. Escolha a porta do seu assunto: cada página explica quando procurar, o que separar e quem atende.</p></Sobe></div>
      </section>
      <Portas />

      <section className="creme faixa vao" data-tom="claro">
        <Linhas linhas={["Quem vai", "ouvir você"]} /><Quem />
      </section>

      <section className="linho faixa vao" data-tom="claro">
        <Linhas linhas={["O que", "aconteceu?"]} /><Situacoes />
      </section>

      <section className="oab vinho" data-tom="escuro">
        <Foto src="/fotos/beca.webp" alt="Beca preta de advocacia dobrada, com faixa de cetim vinho" razao="auto" posicao="100% 50%" />
        <div className="oab-t faixa"><Linhas linhas={["Elas também", "defendem quem", "defende."]} />
          <Sobe className="corpo"><p>Na OAB Penha de França, a Dra. Luana preside a Comissão de Direitos e Prerrogativas e a Dra. Camila é a vice-presidente. É a comissão que age quando uma advogada ou um advogado é impedido de trabalhar.</p><p>Em outubro de 2025, as duas mediaram o painel sobre prerrogativas na fase policial, no simpósio da Regional Leste da OAB SP.</p><p><Elo className="elo" href="/advogadas" nome="Advogadas">Conhecer as advogadas</Elo></p></Sobe></div>
      </section>

      <section className="linho faixa vao" data-tom="claro"><Linhas linhas={["Do primeiro contato", "em diante"]} /><Passos /></section>

      <Filme base="/frames/duas" total={quadros.duas} altura={250} alt="Duas xícaras de café vistas de cima, lado a lado, sobre linho vinho"
        caps={[{ de: 0.76, ate: 1.01, classe: "cap2 meio", no: <p className="t2">Duas advogadas. A mesma mesa.</p> }]} />

      <section className="creme faixa vao" data-tom="claro">
        <div className="duas topo-a"><div><Linhas linhas={["Dúvidas", "comuns"]} /><Sobe><p className="corpo" style={{ marginTop: 24 }}>Respostas gerais. O seu caso tem detalhes que só aparecem na conversa.</p></Sobe></div><Duvidas itens={duvidas} /></div>
      </section>

      <Mural foto="/fotos/mesa.webp" alt="Mãos de duas advogadas sobre documentos, uma de blazer vinho e outra de linho creme">
        <h2 className="t1">Vamos conversar?</h2>
        <p className="corpo">Escolha com quem falar. A conversa já começa com quem vai cuidar do assunto.</p>
        <div className="botoes">{advogadas.map((a) => <Botao key={a.slug} tipo={a.slug === "camila" ? "claro" : "fio"} href={zap(`Olá, ${a.nome}! Vim pelo site e gostaria de conversar.`, a.numero)}>{a.slug === "camila" ? "Penal, Dra. Camila" : "Trabalhista e Família, Dra. Luana"}</Botao>)}</div>
      </Mural>
    </>
  );
}
