import Botao from "@/components/Botao";
import { Linhas } from "@/components/Mov";
export default function NaoAchou() {
  return <section className="capa vinho" data-tom="escuro"><Linhas as="h1" className="t1" espera linhas={["Esta página", "não existe."]} /><p className="corpo">O endereço mudou ou foi digitado errado.</p><div><Botao href="/" nome="Casco & Damasceno" tipo="claro">Voltar ao início</Botao></div></section>;
}
