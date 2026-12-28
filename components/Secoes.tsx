"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { advogadas, passos, zap } from "@/lib/site";
import { Elo, menosMovimento } from "./Casca";
import Botao from "./Botao";
import { Linhas, Sobe } from "./Mov";
import Im from "./Im";
/* eslint-disable @next/next/no-img-element */

/** Quatro passos: o texto anda, a foto troca com a curva do D. */
export function Passos() {
  const r = useRef<HTMLDivElement>(null), [n, setN] = useState(0);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger); const el = r.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.querySelectorAll<HTMLImageElement>(".quadro img").forEach((i) => { i.loading = "eager"; }); io.disconnect(); } }, { rootMargin: "150% 0px" }); io.observe(el);
    const ts = Array.from(el.querySelectorAll(".passo")).map((e, i) => ScrollTrigger.create({ trigger: e, start: "top 56%", end: "bottom 56%", onToggle: (s) => { if (s.isActive) setN(i); } }));
    return () => { io.disconnect(); ts.forEach((t) => t.kill()); };
  }, []);
  return (
    <div className="passos" ref={r}>
      <ol>{passos.map((p, i) => <li key={p.nome} className={`passo${n === i ? " on" : ""}`}><div className="mini"><img src={p.foto.replace("/fotos/", "/fotos/p/")} alt={p.alt} loading="lazy" style={{ objectPosition: p.pos }} /></div><h3 className="t2">{p.nome}</h3><p className="corpo">{p.texto}</p></li>)}</ol>
      <div className="lado"><div className="quadro">{passos.map((p, i) => <div key={p.nome} className={`f${i === n ? " on" : i < n ? " foi" : ""}`}><img src={p.foto.replace("/fotos/", "/fotos/m/")} alt="" loading="lazy" style={{ objectPosition: p.pos }} /></div>)}</div></div>
    </div>
  );
}

/** As duas advogadas, lado a lado e em alturas diferentes; o retrato corre um pouco dentro da moldura. */
export function Quem() {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (menosMovimento()) return; gsap.registerPlugin(ScrollTrigger);
    const c = gsap.context(() => { gsap.utils.toArray<HTMLElement>(".qm-f img").forEach((f) => gsap.fromTo(f, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: f.parentElement, start: "top bottom", end: "bottom top", scrub: true } })); }, r);
    return () => c.revert();
  }, []);
  return (
    <div className="quem" ref={r}>{advogadas.map((a) => (
      <article className="qm" key={a.slug}>
        <Elo href="/advogadas" nome="Advogadas" className="qm-f"><Im src={a.foto} alt={a.alt} pos="50% 30%" sizes="(max-width: 860px) 100vw, 46vw" /></Elo>
        <p className="ar">{a.area}</p><Linhas as="h3" className="t2" linhas={a.curto.split(" ").map((n, i) => (i ? n : `Dra. ${n}`))} />
        <Sobe className="qm-t"><p className="corpo">{a.casa}</p><ul>{a.fatos.map(([k, v]) => <li key={k}><span>{k}</span>{v}</li>)}</ul>
          <Botao href={zap(`Olá, ${a.nome}! Vim pelo site e gostaria de conversar.`, a.numero)}>Falar com a Dra. {a.curto.split(" ")[0]}</Botao></Sobe>
      </article>))}</div>
  );
}

const POS: Record<string, string> = { caderno: "50% 50%", escala: "42% 50%", penal: "100% 50%" };
const G: [string, number][][] = [[["temis", 0.92], ["escala", 1.3], ["aliancas", 1]], [["relogio", 1], ["familia", 1.3], ["autos", 1]], [["penal", 1.5], ["", 0], ["trabalho", 1.5]], [["assina", 1.2], ["caderno", 1.02], ["urso", 1.1]], [["beca", 1.1], ["telefone", 1.2], ["folheia", 1]]];
/** Mural em colunas com velocidades próprias; a foto do meio cresce até virar a tela inteira. */
export function Mural({ foto, alt, children }: { foto: string; alt: string; children: ReactNode }) {
  const r = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = r.current!; if (menosMovimento()) { el.querySelector<HTMLElement>(".cresce")!.style.setProperty("--v", "1"); return; } gsap.registerPlugin(ScrollTrigger);
    const c = gsap.context(() => {
      const q = gsap.utils.selector(el), t = gsap.timeline({ scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } });
      const janela = () => { const b = q(".vaga")[0], pl = q(".palco")[0], W = pl.clientWidth, H = pl.clientHeight, w = b.clientWidth, h = b.clientHeight, x = (b.parentElement as HTMLElement).offsetLeft; return `inset(${((H - h) / 2 / H) * 100}% ${((W - x - w) / W) * 100}% ${((H - h) / 2 / H) * 100}% ${(x / W) * 100}%)`; };
      gsap.set(q(".fim > *"), { autoAlpha: 0 }); const v = [-16, 20, 0, -24, 14]; q(".c").forEach((x, i) => { t.fromTo(x, { yPercent: -v[i] }, { yPercent: v[i], duration: 1, ease: "none" }, 0); });
      const cr = q(".cresce")[0];
      t.fromTo(cr, { clipPath: janela }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.4, ease: "power2.inOut" }, 0.4).fromTo(cr.firstElementChild, { scale: 0.62 }, { scale: 1, duration: 0.4, ease: "power2.inOut" }, 0.4)
        .fromTo(cr, { "--v": 0 }, { "--v": 1, duration: 0.16 }, 0.7).fromTo(q(".fim > *"), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, stagger: 0.03, duration: 0.12 }, 0.74);
    }, el);
    return () => c.revert();
  }, []);
  return (
    <section className="mural vinho" ref={r} data-tom="escuro" data-livre>
      <div className="palco">
        <div className="grade" aria-hidden="true">{G.map((l, k) => <div className="c" key={k}>{l.map(([f, p], i) => f ? <div key={i} style={{ aspectRatio: p }}><img src={`/fotos/p/${f}.webp`} alt="" loading="lazy" style={{ objectPosition: POS[f] ?? "100% 50%" }} /></div> : <div key={i} className="vaga" />)}</div>)}</div>
        <div className="cresce"><Im src={foto} alt={alt} pos="46% 50%" sizes="(orientation: portrait) 160vh, 100vw" /></div>
        <div className="fim">{children}</div>
      </div>
    </section>
  );
}
