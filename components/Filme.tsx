"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Cap = { de: number; ate: number; no: ReactNode; classe: string };

/** Voo em quadros ligado à rolagem. Baixa primeiro uma grade larga e vai refinando, então dá para rolar antes de tudo chegar. */
export default function Filme({ base, total: qtd, altura = 260, caps, alt, topo = 1, folga = 1.06, atras, frente }: { base: string; total: { d: number; m: number }; altura?: number; caps: Cap[]; alt: string; /** no celular, quanto da altura a imagem ocupa a partir de cima */ topo?: number; /** maior que 1: o filme termina antes da seção */ folga?: number; /** texto que fica atrás do objeto */ atras?: ReactNode; /** quadros recortados do objeto, que passam na frente do texto */ frente?: { d: number; m: number } }) {
  const raiz = useRef<HTMLElement>(null), tela = useRef<HTMLCanvasElement>(null), telaF = useRef<HTMLCanvasElement>(null), fundo = useRef<HTMLDivElement>(null);
  const [cap, setCap] = useState(caps[0]?.de === 0 ? 0 : -1); // -1: voo limpo, sem texto nem véu

  const [pe, setPe] = useState<boolean | null>(null); // tela em pé: troca de filme se o aparelho girar; aba ainda sem tamanho espera
  useEffect(() => {
    const q = window.matchMedia("(max-width: 860px) and (orientation: portrait)"), ve = () => { if (innerWidth > 0 && innerHeight > 0) setPe(q.matches); };
    ve(); addEventListener("resize", ve); q.addEventListener("change", ve); return () => { removeEventListener("resize", ve); q.removeEventListener("change", ve); };
  }, []);

  useEffect(() => {
    if (pe === null) return;
    gsap.registerPlugin(ScrollTrigger);
    const c = tela.current!, g = c.getContext("2d", { alpha: false })!, mob = pe;
    const dir = mob ? "m" : "d", total = qtd[dir], ims: (HTMLImageElement | undefined)[] = new Array(total), ok: boolean[] = new Array(total).fill(false);
    const cf = telaF.current, gf = cf?.getContext("2d") ?? null, nf = frente?.[dir] ?? 0, rec: (HTMLImageElement | undefined)[] = [], okF: boolean[] = [];
    let alvo = 0, atual = 0, suja = true, vivo = true, visivel = true, W = 0, H = 0;
    const mede = () => { const r = c.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2); W = Math.round(r.width * k); H = Math.round(r.height * k); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; if (cf) { cf.width = W; cf.height = H; } } suja = true; };
    const suave = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };
    let parte = mob ? topo : 1;
    const pinta = (g: CanvasRenderingContext2D, im: HTMLImageElement) => {
      const A = Math.round(H * parte), e = Math.max(W / im.naturalWidth, A / im.naturalHeight), w = im.naturalWidth * e, h = im.naturalHeight * e;
      if (parte < 1) { g.save(); g.beginPath(); g.rect(0, 0, W, A); g.clip(); }
      g.imageSmoothingQuality = "high"; g.drawImage(im, (W - w) / 2, (A - h) * 0.5, w, h);
      if (parte < 1) g.restore();
    };
    const desenha = () => {
      // sempre um quadro só, o mais próximo já carregado: em voo rápido, fundir dois quadros cria fantasma
      const n = Math.round(atual); let k = -1;
      for (let j = 0; j < total && k < 0; j++) { if (ok[n - j]) k = n - j; else if (ok[n + j]) k = n + j; }
      if (k < 0) return; parte = mob && topo < 1 ? topo + (1 - topo) * suave((atual / (total - 1) - 0.1) / 0.42) : 1; pinta(g, ims[k]!);
      if (gf && fundo.current) {
        const q = atual / Math.max(1, nf - 1); gf.clearRect(0, 0, W, H); if (k < nf && okF[k]) pinta(gf, rec[k]!);
        fundo.current.style.opacity = String(1 - suave((q - 0.45) / 0.5)); fundo.current.style.transform = `translate3d(0, ${(-q * H / (c.width / c.clientWidth) * 0.09).toFixed(1)}px, 0) scale(${1 + q * 0.05})`;
      }
      if (parte < 1) { const A = Math.round(H * parte), d = g.createLinearGradient(0, A * 0.72, 0, A); d.addColorStop(0, "rgba(42,7,16,0)"); d.addColorStop(1, "rgb(42,7,16)"); g.fillStyle = d; g.fillRect(0, A * 0.72, W, H); g.fillStyle = "#2a0710"; g.fillRect(0, A - 1, W, H - A + 1); }
    };
    const carrega = (i: number) => new Promise<void>((r) => {
      if (ims[i] || !vivo) return r();
      const im = new Image(); im.decoding = "async"; ims[i] = im;
      im.onload = () => { (i === 0 && im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => { ok[i] = true; suja = true; r(); }); };
      im.onerror = () => { ims[i] = undefined; r(); }; im.src = `${base}/${dir}/${String(i).padStart(3, "0")}.webp?v=3`;
    });
    // ordem: primeiro, último, depois a grade vai ficando mais fina
    const ordem: number[] = [0, total - 1]; for (const p of [16, 8, 4, 2, 1]) for (let i = 0; i < total; i += p) if (!ordem.includes(i)) ordem.push(i);
    const recorte = (i: number) => new Promise<void>((r) => { if (rec[i] || !vivo || i >= nf) return r(); const im = new Image(); im.decoding = "async"; rec[i] = im; im.onload = () => { okF[i] = true; suja = true; r(); }; im.onerror = () => { rec[i] = undefined; r(); }; im.src = `${base}/${dir}f/${String(i).padStart(3, "0")}.webp?v=3`; });
    let chegou: () => void = () => {}; const perto = new Promise<void>((r) => { chegou = r; });
    const longe = new IntersectionObserver(([e]) => { if (e.isIntersecting) { chegou(); longe.disconnect(); } }, { rootMargin: "220% 0px" }); longe.observe(raiz.current!);
    (async () => {
      await Promise.all([carrega(0), recorte(0)]); mede(); desenha();
      (window as unknown as { __filme?: boolean }).__filme = true; window.dispatchEvent(new Event("filme-pronto"));
      await perto; const fila = ordem.slice(1); await Promise.all(Array.from({ length: mob ? 4 : 6 }, async () => { while (fila.length && vivo) { const i = fila.shift()!; await Promise.all([carrega(i), recorte(i)]); } }));
    })();
    let ult = -1;
    const passo = () => { if (!visivel) return; const d = alvo - atual; if (Math.abs(d) > 0.004) { atual += d * 0.16; suja = true; }
      // prepara os próximos quadros no sentido da rolagem, sem manter o filme inteiro aberto na memória
      const n = Math.round(atual); if (n !== ult) { ult = n; const s = d < 0 ? -1 : 1; for (let k = 1; k < 6; k++) { const j = n + k * s; if (ok[j]) ims[j]!.decode?.().catch(() => {}); } } if (suja) { suja = false; desenha(); } };
    gsap.ticker.add(passo);
    const st = ScrollTrigger.create({ trigger: raiz.current, start: "top top", end: "bottom bottom", onUpdate: (s) => { alvo = Math.min(1, s.progress * folga) * (total - 1); const p = s.progress; let q = -1; caps.forEach((x, i) => { if (p >= x.de && p <= x.ate) q = i; }); setCap(q); } });
    alvo = atual = Math.min(1, st.progress * folga) * (total - 1);
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; suja = true; }); io.observe(raiz.current!);
    const ro = new ResizeObserver(mede); ro.observe(c);
    return () => { vivo = false; gsap.ticker.remove(passo); st.kill(); io.disconnect(); longe.disconnect(); ro.disconnect(); ims.forEach((i) => { if (i) { i.onload = null; i.onerror = null; } }); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pe, base, qtd.d, qtd.m, topo, folga, frente?.d, frente?.m]);

  return (
    <section className="filme" ref={raiz} data-filme data-tom="escuro" data-livre style={{ height: `${altura}vh`, "--topo": `${topo * 100}%` } as CSSProperties}>
      <div className="palco">
        <picture>
          <source media="(max-width: 860px) and (orientation: portrait)" srcSet={`${base}/m/000.webp?v=3`} />
          <img src={`${base}/d/000.webp?v=3`} alt={alt} fetchPriority="high" />
        </picture>
        <canvas ref={tela} aria-hidden="true" />
        {atras ? <div className="atras" ref={fundo}>{atras}</div> : null}
        {frente ? <canvas className="frente" ref={telaF} aria-hidden="true" /> : null}
        <div className={`veu${cap < 0 ? " limpo" : ""}`} />
        {caps.map((x, i) => <div key={i} className={`cap ${x.classe}${cap === i ? "" : " off"}`} aria-hidden={cap !== i}>{x.no}</div>)}
      </div>
    </section>
  );
}
