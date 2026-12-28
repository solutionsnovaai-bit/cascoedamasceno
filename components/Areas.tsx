"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { situacoes } from "@/lib/site";
import Botao from "./Botao";
import Im from "./Im";
import { Elo, menosMovimento } from "./Casca";
/* eslint-disable @next/next/no-img-element */

/** Duas portas em tela cheia, uma por atuação. A que recebe o olhar cresce, e a foto acompanha o link apontado. */
export function Portas() {
  const r = useRef<HTMLDivElement>(null), [fam, setFam] = useState(false);
  useEffect(() => {
    if (menosMovimento()) return; gsap.registerPlugin(ScrollTrigger);
    const c = gsap.context(() => { gsap.utils.toArray<HTMLElement>(".porta .foto").forEach((f) => gsap.fromTo(f, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: f.parentElement, start: "top bottom", end: "bottom top", scrub: true } })); }, r);
    return () => c.revert();
  }, []);
  useEffect(() => {
    if (menosMovimento() || window.matchMedia("(hover: hover)").matches) return; let id = 0; const el = r.current!;
    const io = new IntersectionObserver(([e]) => { clearInterval(id); if (e.isIntersecting) id = window.setInterval(() => setFam((v) => !v), 3600); }, { threshold: 0.35 }); io.observe(el.lastElementChild!);
    return () => { io.disconnect(); clearInterval(id); };
  }, []);
  return (
    <div className="portas vinho" ref={r} data-tom="escuro" data-livre>
      <article className="porta">
        <div className="foto"><Im src="/fotos/penal.webp" alt="Código Penal encadernado em couro vinho ao lado da estatueta da Justiça" pos="100% 50%" sizes="(max-width: 860px) 160vw, 75vw" /></div>
        <div className="txt"><p className="de">Dra. Camila Casco</p><h3 className="t1"><Elo href="/atuacao/penal" nome="Penal">Penal</Elo></h3><p>Da intimação ao último recurso. Investigação, processo e orientação antes de falar com qualquer autoridade.</p><Botao href="/atuacao/penal" nome="Penal" tipo="claro">Entrar em Penal</Botao></div>
      </article>
      <article className="porta">
        <div className={`foto troca${fam ? " b" : ""}`}><Im src="/fotos/trabalho.webp" alt="Carteira de trabalho brasileira sobre um exemplar da CLT" pos="100% 50%" sizes="(max-width: 860px) 160vw, 75vw" /><Im src="/fotos/familia.webp" alt="Mão de mãe segurando a mão de uma criança" pos="100% 60%" sizes="(max-width: 860px) 160vw, 75vw" /></div>
        <div className="txt"><p className="de">Dra. Luana Damasceno</p><h3 className="t1">Trabalhista<br />e Família</h3><p>Rescisão, jornada e defesa de empresas. Divórcio, guarda, pensão e alvará.</p>
          <div className="botoes"><span onPointerEnter={() => setFam(false)} onFocus={() => setFam(false)}><Botao href="/atuacao/trabalhista" nome="Trabalhista" tipo="claro">Trabalhista</Botao></span><span onPointerEnter={() => setFam(true)} onFocus={() => setFam(true)}><Botao href="/atuacao/familia" nome="Família" tipo="claro">Família</Botao></span></div></div>
      </article>
    </div>
  );
}

/** Situações do dia a dia: a foto anda com peso até a linha apontada. */
export function Situacoes() {
  const s = useRef<HTMLDivElement>(null), [n, setN] = useState(-1), ult = useRef(0); if (n >= 0) ult.current = n;
  useEffect(() => {
    const el = s.current!; if (!window.matchMedia("(hover: hover)").matches) return; const lista = el.previousElementSibling as HTMLElement; let y = 0, v = 0, ligou = false;
    const t = (_: number, dms: number) => {
      const l = lista.children[ult.current] as HTMLElement | undefined; if (!l || !el.classList.contains("on")) { ligou = false; return; }
      const a = lista.getBoundingClientRect(), r = l.getBoundingClientRect(), h = el.offsetHeight, alvo = Math.max(0, Math.min(a.height - h, r.top - a.top + r.height / 2 - h / 2)), dt = Math.min(0.032, dms / 1000);
      if (!ligou) { ligou = true; y = alvo; v = 0; } v += ((alvo - y) * 150 - v * 17) * dt; y += v * dt; el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    };
    gsap.ticker.add(t); return () => gsap.ticker.remove(t);
  }, []);
  return (
    <div className="sits-caixa">
      <ul className="sits" onPointerLeave={() => setN(-1)}>{situacoes.map((d, i) => <li key={d.nome} onPointerEnter={() => setN(i)}><Elo href={d.href} nome={d.area} className="sit"><span className="sit-o" aria-hidden="true"><img src={d.foto.replace("/fotos/", "/fotos/p/")} alt="" loading="lazy" style={{ objectPosition: d.pos }} /></span><h3 className="t3">{d.nome}</h3><p className="corpo">{d.texto}</p><span className="ar">{d.area}</span></Elo></li>)}</ul>
      <div className={`segue${n >= 0 ? " on" : ""}`} ref={s} aria-hidden="true">{situacoes.map((d, i) => <img key={d.nome} className={i === (n < 0 ? ult.current : n) ? "on" : ""} src={d.foto.replace("/fotos/", "/fotos/p/")} alt="" loading="lazy" style={{ objectPosition: d.pos }} />)}</div>
    </div>
  );
}

/** Capa de página: a foto aparece inteira num quadro ao lado do título e cresce até a tela toda. */
export function Capa({ foto, alt, pos, cima, baixo }: { foto: string; alt: string; pos?: string; cima: ReactNode; baixo: ReactNode }) {
  const r = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = r.current!; gsap.registerPlugin(ScrollTrigger);
    let fim = () => {}; const c = gsap.context(() => {
      const q = gsap.utils.selector(el), P = q(".palco")[0] as HTMLElement, R = 2560 / 1703;
      const J = q(".janela")[0] as HTMLElement, a = { k: 0 };
      // medida sempre refeita a partir do tamanho atual da tela: vale na chegada, na volta, ao girar e ao redimensionar
      const poe = () => {
        const W = P.clientWidth, H = P.clientHeight; if (!W || !H) return; const m = parseFloat(getComputedStyle(q(".em-cima")[0]).paddingLeft), pe = W <= 860 && H > W;
        const w = pe ? W - 2 * m : Math.min(W * 0.5, (H - 150) * R), h = w / R, x = pe ? m : W - m - w, y = pe ? H * 0.7 - h / 2 : (H - h) / 2 + 26, k = a.k, v = 1 - k;
        J.style.left = `${(x * v).toFixed(1)}px`; J.style.top = `${(y * v).toFixed(1)}px`; J.style.width = `${(w * v + W * k).toFixed(1)}px`; J.style.height = `${(h * v + H * k).toFixed(1)}px`;
      };
      const t = gsap.timeline({ onUpdate: poe, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: menosMovimento() ? true : 0.5, onRefresh: poe, onUpdate: (s) => { el.dataset.tom = s.progress > 0.5 ? "escuro" : "claro"; } } });
      const ro = new ResizeObserver(poe); ro.observe(P); fim = () => ro.disconnect(); poe();
      t.to(a, { k: 1, duration: 0.7, ease: "power2.inOut" }, 0)
        .to(q(".em-cima"), { yPercent: -24, autoAlpha: 0, duration: 0.3 }, 0.06).fromTo(q(".janela"), { "--v": 0 }, { "--v": 1, duration: 0.2 }, 0.55)
        .fromTo(q(".em-baixo"), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.2 }, 0.64).to({}, { duration: 0.14 });
    }, el);
    return () => { fim(); c.revert(); };
  }, []);
  return <section className="capa-foto creme" ref={r} data-tom="claro" data-livre><div className="palco"><div className="em-cima">{cima}</div><div className="janela"><Im src={foto} alt={alt} pos={pos} prio sizes="(orientation: portrait) 160vh, 100vw" /></div><div className="em-baixo">{baixo}</div></div></section>;
}

/** Perguntas que abrem com o elemento nativo do navegador, então funcionam até sem JavaScript. */
export function Duvidas({ itens }: { itens: { p: string; r: string; href?: string; area?: string }[] }) {
  return <div className="duvidas">{itens.map((d) => <details key={d.p} name="duvida"><summary><h3 className="t4">{d.p}</h3><i aria-hidden="true" /></summary><div><p className="corpo">{d.r}</p>{d.href ? <Elo className="elo" href={d.href} nome={d.area}>Ver tudo sobre {d.area}</Elo> : null}</div></details>)}</div>;
}

export function Proximo({ href, nome, foto, titulo, texto, pos }: { href: string; nome: string; foto: string; titulo: string; texto: string; pos?: string }) {
  return <Elo href={href} nome={nome} className="proximo" data-tom="escuro" data-livre><Im src={foto} alt="" pos={pos} sizes="(orientation: portrait) 120vw, 100vw" /><p>{texto}</p><span className="t1">{titulo}</span></Elo>;
}
