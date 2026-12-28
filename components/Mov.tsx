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

/** Texto grande que sobe linha por linha, uma vez. Só movimento de posição, sem desfoque, para rodar liso no celular; no fim volta a ser texto puro. */
export function Surge({ texto, className = "" }: { texto: string; className?: string }) {
  const r = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = r.current; if (!el || menosMovimento()) return; let t: gsap.core.Tween | null = null;
    const volta = () => { t?.kill(); t = null; el.textContent = texto; };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      el.replaceChildren(...texto.split(" ").flatMap((p) => { const s = document.createElement("span"); s.textContent = p; return [s, document.createTextNode(" ")]; }));
      const ls = new Map<number, string[]>(); Array.from(el.children).forEach((s) => { const y = (s as HTMLElement).offsetTop; ls.set(y, [...(ls.get(y) ?? []), s.textContent!]); });
      const dentro = Array.from(ls.values()).map((ps) => { const a = document.createElement("span"), b = document.createElement("span"); a.className = "lin"; a.style.whiteSpace = "nowrap"; b.textContent = ps.join(" ") + " "; a.append(b); return a; });
      el.replaceChildren(...dentro); t = gsap.fromTo(dentro.map((a) => a.firstChild), { yPercent: 112 }, { yPercent: 0, duration: 0.95, ease: "power4.out", stagger: 0.075, force3D: true, onComplete: volta });
    }, { threshold: 0.12 });
    io.observe(el); return () => { io.disconnect(); if (t) volta(); };
  }, [texto]);
  return <p ref={r} className={className}>{texto}</p>;
}

/** Cartaz de uma tela: as frases ficam sempre inteiras e legíveis; a rolagem só faz cada linha deslizar um pouco para o seu lado. */
export function Cartaz({ frases, fim }: { frases: string[]; fim: string }) {
  const r = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = r.current; if (!el || menosMovimento()) return; gsap.registerPlugin(ScrollTrigger);
    const c = gsap.context(() => { gsap.utils.toArray<HTMLElement>(".cz > *").forEach((l, i) => { const v = i % 2 ? -1 : 1; gsap.fromTo(l, { x: () => -innerWidth * 0.05 * v }, { x: () => innerWidth * 0.05 * v, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7, invalidateOnRefresh: true } }); }); }, el);
    return () => c.revert();
  }, []);
  return <section className="cartaz vinho" ref={r} data-tom="escuro"><div className="cz">{frases.map((f) => <Linhas key={f} as="p" className="cz-l" linhas={[f]} />)}</div><Linhas as="p" className="t3 cz-f" linhas={[fim]} /></section>;
}

/** Foto que abre da esquerda para a direita, com leve recuo de câmera. */
export function Foto({ src, alt, className = "", razao = "4 / 5", posicao = "50% 50%" }: { src: string; alt: string; className?: string; razao?: string; posicao?: string }) {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = r.current; if (!el || menosMovimento()) return; gsap.registerPlugin(ScrollTrigger);
    const c = gsap.context(() => {
      gsap.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut", scrollTrigger: { trigger: el, start: "top 84%" } });
      gsap.fromTo(el.querySelector("img"), { scale: 1.08 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => c.revert();
  }, []);
  return <div ref={r} className={`foto-r ${className}`} style={{ aspectRatio: razao }}><Im src={src} alt={alt} pos={posicao} sizes="(max-width: 860px) 110vw, 60vw" /></div>;
}
