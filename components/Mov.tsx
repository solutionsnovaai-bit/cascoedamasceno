"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { menosMovimento, useCasca } from "./Casca";
import Im from "./Im";

/** Linhas que sobem de dentro de uma máscara. */
export function Linhas({ linhas, as: T = "h2", className = "t2", atraso = 0, espera = false }: { linhas: ReactNode[]; as?: "h1" | "h2" | "h3" | "p"; className?: string; atraso?: number; espera?: boolean }) {
  const r = useRef<HTMLHeadingElement>(null), { pronto } = useCasca();
  useEffect(() => {
    const el = r.current; if (!el || menosMovimento()) return; gsap.registerPlugin(ScrollTrigger);
    const s = el.querySelectorAll<HTMLElement>(".lin > span");
    if (espera && !pronto) { gsap.set(s, { yPercent: 112 }); return; }
    const c = gsap.context(() => { gsap.fromTo(s, { yPercent: 112, rotate: 2.5, transformOrigin: "0 100%" }, { yPercent: 0, rotate: 0, duration: 1.15, ease: "power4.out", stagger: 0.09, delay: atraso, scrollTrigger: espera ? undefined : { trigger: el, start: "top 88%" } }); });
    return () => c.revert();
  }, [pronto, espera, atraso]);
  return <T ref={r} className={className}>{linhas.map((l, i) => <span className="lin" key={i}><span>{l}</span></span>)}</T>;
}

/** Sobe e assenta. */
export function Sobe({ children, className, atraso = 0, espera = false, style }: { children: ReactNode; className?: string; atraso?: number; espera?: boolean; style?: CSSProperties }) {
  const r = useRef<HTMLDivElement>(null), { pronto } = useCasca();
  useEffect(() => {
    const el = r.current; if (!el || menosMovimento()) return; gsap.registerPlugin(ScrollTrigger);
    if (espera && !pronto) { gsap.set(el, { autoAlpha: 0 }); return; }
    const c = gsap.context(() => { gsap.fromTo(el, { y: 44, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out", delay: atraso, scrollTrigger: espera ? undefined : { trigger: el, start: "top 90%" } }); });
    return () => c.revert();
  }, [pronto, espera, atraso]);
  return <div ref={r} className={className} style={style}>{children}</div>;
}

/** Frase que surge do desfoque: cada palavra ganha foco numa onda da esquerda para a direita. Toca sozinha, uma vez, quando a linha entra na tela. */
export function Surge({ texto, className = "" }: { texto: string; className?: string }) {
  const r = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = r.current; if (!el || menosMovimento()) return; gsap.registerPlugin(ScrollTrigger);
    const c = gsap.context(() => {
      const ps = gsap.utils.toArray<HTMLElement>(".p"), foco = window.matchMedia("(hover: hover)").matches ? 16 : 9;
      gsap.set(ps, { opacity: 0, y: "0.22em", filter: `blur(${foco}px)` });
      ScrollTrigger.batch(ps, {
        start: "top 84%", once: true, interval: 0.06,
        onEnter: (lote) => {
          const ls = lote as HTMLElement[], linhas = [...new Set(ls.map((p) => p.offsetTop))].sort((x, y) => x - y);
          ls.forEach((p) => gsap.to(p, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5, ease: "power2.out", delay: linhas.indexOf(p.offsetTop) * 0.16 + ((p.offsetLeft - el.offsetLeft) / el.clientWidth) * 0.6, clearProps: "filter,transform" }));
        },
      });
    }, el);
    return () => c.revert();
  }, []);
  return <p ref={r} className={className}>{texto.split(" ").map((t, i) => <span key={i}><span className="p">{t}</span>{" "}</span>)}</p>;
}

/** Frases curtas que surgem do desfoque e se desfazem enquanto a próxima chega. A rolagem escolhe a frase; o movimento tem tempo próprio. */
export function Frases({ frases, children }: { frases: string[]; children?: ReactNode }) {
  const r = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = r.current; if (!el || menosMovimento()) return; gsap.registerPlugin(ScrollTrigger);
    const c = gsap.context(() => {
      const fs = gsap.utils.toArray<HTMLElement>(".fr"), ps = fs.map((f) => Array.from(f.querySelectorAll<HTMLElement>(".p, .fr-fim"))), foco = window.matchMedia("(hover: hover)").matches ? 22 : 12; let atual = -1;
      gsap.set(ps.flat(), { opacity: 0, filter: `blur(${foco}px)`, y: "0.24em" }); gsap.set(fs, { visibility: "hidden" });
      const vai = (n: number) => {
        if (n === atual) return; const s = n > atual ? 1 : -1, sai = ps[atual], fSai = fs[atual]; atual = n;
        if (sai) { gsap.killTweensOf(sai); gsap.to(sai, { opacity: 0, filter: `blur(${foco}px)`, y: `${-0.24 * s}em`, duration: 0.6, ease: "power2.in", stagger: { amount: 0.16 }, onComplete: () => { if (fs[atual] !== fSai) gsap.set(fSai, { visibility: "hidden" }); } }); }
        gsap.killTweensOf(ps[n]); gsap.set(fs[n], { visibility: "visible" });
        gsap.fromTo(ps[n], { opacity: 0, filter: `blur(${foco}px)`, y: `${0.24 * s}em` }, { opacity: 1, filter: "blur(0px)", y: 0, duration: 1.25, ease: "power2.out", delay: sai ? 0.62 : 0, stagger: { amount: 0.5 } });
      };
      ScrollTrigger.create({ trigger: el, start: "top 82%", end: "bottom bottom", onEnter: () => vai(0) });
      ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: (s) => vai(Math.min(fs.length - 1, Math.floor(s.progress * fs.length))) });
    }, el);
    return () => c.revert();
  }, [frases.length]);
  return (
    <section className="frases vinho" ref={r} data-tom="escuro" style={{ "--n": frases.length } as CSSProperties}>
      <div className="palco">{frases.map((f, i) => <div className="fr" key={i}><p>{f.split(" ").map((t, k) => <span key={k}><span className="p">{t}</span>{" "}</span>)}</p>{i === frases.length - 1 && children ? <div className="fr-fim">{children}</div> : null}</div>)}</div>
    </section>
  );
}

/** Foto que abre da esquerda para a direita, com leve recuo de câmera. */
export function Foto({ src, alt, className = "", razao = "4 / 5", posicao = "50% 50%" }: { src: string; alt: string; className?: string; razao?: string; posicao?: string }) {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = r.current; if (!el || menosMovimento()) return; gsap.registerPlugin(ScrollTrigger);
    const c = gsap.context(() => {
      gsap.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut", scrollTrigger: { trigger: el, start: "top 84%" } });
      gsap.fromTo(el.querySelector("img"), { scale: 1.22 }, { scale: 1.02, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => c.revert();
  }, []);
  return <div ref={r} className={`foto-r ${className}`} style={{ aspectRatio: razao }}><Im src={src} alt={alt} pos={posicao} sizes="(max-width: 860px) 110vw, 60vw" /></div>;
}
