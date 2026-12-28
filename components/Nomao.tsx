"use client";
import { useEffect, useState } from "react";
import { Linhas, Sobe } from "./Mov";

/** O nome em tamanho de cartaz: uma linha no computador, duas no celular em pé. */
export default function Nomao() {
  const [pe, setPe] = useState(false);
  useEffect(() => { const q = window.matchMedia("(max-width: 860px) and (orientation: portrait)"), f = () => setPe(q.matches); f(); q.addEventListener("change", f); return () => q.removeEventListener("change", f); }, []);
  return <div className="nome-g"><Linhas key={pe ? "p" : "d"} as="h1" className="ng" espera linhas={pe ? ["Casco &", "Damasceno"] : ["Casco & Damasceno"]} /><Sobe espera atraso={0.55} className="ng-sub"><p>Advogadas Associadas</p></Sobe></div>;
}
