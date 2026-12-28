import type { ReactNode } from "react";
import { Elo } from "./Casca";

const Seta = () => <svg className="seta" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5.5 19.5 12 13 18.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
export default function Botao({ href, children, tipo = "", nome }: { href: string; children: ReactNode; tipo?: "" | "claro" | "fio"; nome?: string }) {
  const cls = `bt${tipo ? ` bt--${tipo}` : ""}`, dentro = <><span>{children}</span><Seta /></>;
  if (/^https?:/.test(href)) return <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{dentro}</a>;
  return <Elo className={cls} href={href} nome={nome}>{dentro}</Elo>;
}
