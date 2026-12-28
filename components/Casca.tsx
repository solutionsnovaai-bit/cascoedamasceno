"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { desenhaPano } from "@/lib/pano";
import { menu } from "@/lib/site";
import { CD } from "./marca";

type Ctx = { ir: (href: string, nome?: string) => void; pronto: boolean; lenis: () => Lenis | null };
const Casca = createContext<Ctx>({ ir: () => {}, pronto: false, lenis: () => null });
export const useCasca = () => useContext(Casca);
export const menosMovimento = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Link interno: a página muda por trás do pano. */
export function Elo({ href, nome, children, onClick, ...r }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; nome?: string; children: ReactNode }) {
  const { ir } = useCasca();
  const router = useRouter();
  return (
    <a href={href} {...r}
      onPointerEnter={() => router.prefetch(href)}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault(); ir(href, nome);
      }}>{children}</a>
  );
}

export default function CascaProvider({ children }: { children: ReactNode }) {
  const router = useRouter(), rota = usePathname();
  const lenis = useRef<Lenis | null>(null), cv = useRef<HTMLCanvasElement>(null), cx = useRef<HTMLDivElement>(null), rot = useRef<HTMLSpanElement>(null);
  const est = useRef({ ocupado: false, destino: "", saiu: null as null | (() => void) });
  const [pronto, setPronto] = useState(false);

  // rolagem com inércia; no toque fica a rolagem nativa do aparelho
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (menosMovimento()) return;
    const l = new Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true });
    lenis.current = l; l.on("scroll", ScrollTrigger.update);
    const t = (s: number) => l.raf(s * 1000);
    gsap.ticker.add(t); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(t); l.destroy(); lenis.current = null; };
  }, []);

  const pano = useCallback((abrir: boolean, dur: number, ease = abrir ? "power3.inOut" : "power2.out") => new Promise<void>((fim) => {
    const c = cv.current, caixa = cx.current; if (!c || !caixa) return fim();
    const g = c.getContext("2d"); if (!g) return fim();
    const k = Math.min(window.devicePixelRatio || 1, 1.5), w = innerWidth, h = innerHeight;
    c.width = w * k; c.height = h * k; g.setTransform(k, 0, 0, k, 0, 0);
    desenhaPano(g, w, h, 0, abrir); caixa.classList.add("on"); const o = { p: 0 };
    gsap.to(o, { p: 1, duration: dur, ease, onUpdate: () => desenhaPano(g, w, h, o.p, abrir), onComplete: () => { if (abrir) { caixa.classList.remove("on"); g.clearRect(0, 0, w, h); } fim(); } });
  }), []);

  // abertura da primeira visita: o logo se monta em CSS (não depende do JS) e o pano abre para a página
  useEffect(() => {
    const html = document.documentElement, abre = document.querySelector<HTMLElement>(".abre");
    if (html.classList.contains("sem-abre") || !abre) { html.classList.add("abriu"); setPronto(true); return; }
    try { sessionStorage.setItem("cd-abre", "1"); } catch {}
    lenis.current?.stop(); html.classList.add("trava");
    const num = abre.querySelector(".conta"), t0 = performance.now(); let vivo = true, id = 0;
    const heroi = new Promise<void>((r) => { if ((window as unknown as { __filme?: boolean }).__filme || !document.querySelector("[data-filme]")) r(); else window.addEventListener("filme-pronto", () => r(), { once: true }); });
    let carregou = false; Promise.all([heroi, document.fonts?.ready]).then(() => { carregou = true; });
    let v = 0;
    const conta = (t: number) => {
      const s = (t - t0) / 1000, teto = carregou || s > 4.2 ? 100 : 82;
      v += (Math.min(teto, s * 62) - v) * 0.16; if (num) num.textContent = String(Math.min(100, Math.round(v)));
      if (v > 99.3) { if (num) num.textContent = "100"; sair(); return; }
      if (vivo) id = requestAnimationFrame(conta);
    };
    const sair = async () => {
      if (!vivo) return; vivo = false; cancelAnimationFrame(id);
      const c = cv.current, g = c?.getContext("2d");
      if (c && g) { const k = Math.min(devicePixelRatio || 1, 1.5); c.width = innerWidth * k; c.height = innerHeight * k; g.setTransform(k, 0, 0, k, 0, 0); cx.current?.classList.add("on"); desenhaPano(g, innerWidth, innerHeight, 0, true); }
      abre.classList.add("indo"); html.classList.remove("trava"); lenis.current?.start();
      setPronto(true); await pano(true, 1.3); html.classList.add("abriu"); ScrollTrigger.refresh();
    };
    id = requestAnimationFrame(conta);
    const pula = () => { v = 99.4; carregou = true; };
    abre.addEventListener("pointerdown", pula); window.addEventListener("keydown", pula, { once: true });
    return () => { vivo = false; cancelAnimationFrame(id); html.classList.remove("trava"); };
  }, [pano]);

  const ir = useCallback(async (href: string, nome?: string) => {
    const u = new URL(href, location.href), e = est.current;
    if (u.pathname === location.pathname) {
      if (u.hash) { const alvo = document.querySelector<HTMLElement>(u.hash); if (alvo) { if (lenis.current) lenis.current.scrollTo(alvo, { offset: -90 }); else alvo.scrollIntoView(); } }
      else if (lenis.current) lenis.current.scrollTo(0); else scrollTo(0, 0);
      return;
    }
    if (e.ocupado) return;
    if (menosMovimento()) { router.push(href); return; }
    const html = document.documentElement;
    e.ocupado = true; e.destino = u.pathname; lenis.current?.stop(); html.classList.add("muda"); router.prefetch(href);
    if (rot.current) { gsap.killTweensOf(rot.current); rot.current.textContent = nome || ""; gsap.fromTo(rot.current, { yPercent: 125, opacity: 1 }, { yPercent: 0, duration: 0.42, ease: "power3.out", delay: 0.08 }); }
    await pano(false, 0.4);
    const chegou = new Promise<void>((r) => { e.saiu = r; });
    router.push(href);
    await Promise.race([chegou, new Promise((r) => setTimeout(r, 6000))]);
    // a página já está atrás do pano: espera só a foto de abertura, com limite curto
    const foto = document.querySelector<HTMLImageElement>('main img[fetchpriority="high"]');
    if (foto) await Promise.race([foto.decode().catch(() => {}), new Promise((r) => setTimeout(r, 350))]);
    if (rot.current) gsap.to(rot.current, { yPercent: -125, duration: 0.26, ease: "power2.in", overwrite: true });
    lenis.current?.start(); e.ocupado = false; html.classList.remove("muda");
    pano(true, 0.7, "power2.out");
  }, [pano, router]);

  // com a página parada, deixa as páginas do menu prontas antes do clique
  useEffect(() => {
    if (!pronto) return;
    const id = setTimeout(() => menu.forEach((m) => router.prefetch(m.href)), 900);
    return () => clearTimeout(id);
  }, [pronto, router]);

  const antes = useRef(rota);
  useEffect(() => {
    if (antes.current === rota) return; antes.current = rota;
    const porClique = !!est.current.saiu;
    lenis.current?.scrollTo(0, { immediate: true, force: true }); scrollTo(0, 0);
    requestAnimationFrame(() => requestAnimationFrame(() => { ScrollTrigger.refresh(); est.current.saiu?.(); est.current.saiu = null; }));
    // voltar/avançar do navegador: abertura curta, sem segurar a pessoa
    if (!porClique && !menosMovimento()) pano(true, 0.8);
  }, [rota, pano]);

  const valor = useMemo(() => ({ ir, pronto, lenis: () => lenis.current }), [ir, pronto]);
  return (
    <Casca.Provider value={valor}>
      <div className="abre" aria-hidden="true"><CD id="abre" traco /><span className="conta">0</span></div>
      {children}
      <div className="cortina" ref={cx} aria-hidden="true"><canvas ref={cv} /><div className="nome"><div className="masc"><span ref={rot} /></div></div></div>
    </Casca.Provider>
  );
}
