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
      gsap.fromTo(el.querySelector("img"), { scale: 1.22 }, { scale: 1.02, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => c.revert();
  }, []);
  return <div ref={r} className={`foto-r ${className}`} style={{ aspectRatio: razao }}><Im src={src} alt={alt} pos={posicao} sizes="(max-width: 860px) 110vw, 60vw" /></div>;
}
