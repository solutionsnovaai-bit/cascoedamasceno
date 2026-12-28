"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { advogadas, menu, zap } from "@/lib/site";
import { Elo, useCasca } from "./Casca";
import Botao from "./Botao";
import { CD, Nome, Sub } from "./marca";

export default function Topo() {
  const rota = usePathname(), { lenis } = useCasca();
  const [tom, setTom] = useState<"claro" | "escuro">("escuro"), [solto, setSolto] = useState(false), [fora, setFora] = useState(false), [aberto, setAberto] = useState(false), [soCd, setSoCd] = useState(rota === "/");
  useEffect(() => {
    let ant = scrollY, id = 0;
    const ve = () => {
      id = 0; const y = scrollY, el = document.elementsFromPoint(innerWidth / 2, 46).find((e) => e.closest("[data-tom]") && !e.closest(".topo, .cortina, .abre"));
      const t = el?.closest<HTMLElement>("[data-tom]")?.dataset.tom; if (t === "claro" || t === "escuro") setTom(t);
      setSoCd(rota === "/" && y < innerHeight * 0.9); setSolto(y > 80 && !el?.closest("[data-livre]")); if (Math.abs(y - ant) > 6) { setFora(y > ant && y > 500); ant = y; }
    };
    const pede = () => { if (!id) id = requestAnimationFrame(ve); };
    ve(); const t1 = setTimeout(ve, 400); addEventListener("scroll", pede, { passive: true }); addEventListener("resize", pede);
    return () => { removeEventListener("scroll", pede); removeEventListener("resize", pede); clearTimeout(t1); cancelAnimationFrame(id); };
  }, [rota]);
  useEffect(() => {
    document.documentElement.classList.toggle("trava", aberto); if (aberto) lenis()?.stop(); else lenis()?.start();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setAberto(false); };
    addEventListener("keydown", esc); return () => removeEventListener("keydown", esc);
  }, [aberto, lenis]);
  useEffect(() => setAberto(false), [rota]);
  const zapPadrao = zap("Olá! Vim pelo site da Casco & Damasceno e gostaria de conversar com uma advogada.");
  const atual = (h: string) => (rota === h ? "page" as const : undefined);
  return (
    <>
      <header className={`topo${solto ? " solto" : ""}${fora && !aberto ? " fora" : ""}${aberto ? " aberto" : ""}${soCd ? " so-cd" : ""}`} data-tom={tom}>
        <Elo href="/" className="marca" aria-label="Casco & Damasceno, página inicial"><CD className="mk" /><span className="nm"><Nome /><Sub /></span></Elo>
        <nav className="nav" aria-label="Principal">
          {menu.map((m) => <Elo key={m.href} href={m.href} nome={m.label} aria-current={atual(m.href)}>{m.label}</Elo>)}
          <a href={zapPadrao} target="_blank" rel="noopener noreferrer" className="nav-zap">WhatsApp</a>
        </nav>
        <button className="abre-menu" aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>{aberto ? "Fechar" : "Menu"}</button>
      </header>
      <div className={`menu${aberto ? " on" : ""}`} id="menu" aria-hidden={!aberto} inert={!aberto}>
        <ul>{[{ href: "/", label: "Início" }, ...menu].map((m) => <li key={m.href}><Elo href={m.href} nome={m.label} aria-current={atual(m.href)} onClick={() => { if (rota === m.href) setAberto(false); }}>{m.label}</Elo></li>)}</ul>
        <div className="menu-pe"><Botao href={zapPadrao} tipo="claro">Chamar no WhatsApp</Botao>{advogadas.map((a) => <p key={a.slug}>{a.nome}, {a.numeroLabel}</p>)}</div>
      </div>
    </>
  );
}
