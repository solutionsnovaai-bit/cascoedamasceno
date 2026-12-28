"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Cap = { de: number; ate: number; no: ReactNode; classe: string };

/** Voo em quadros ligado à rolagem. Baixa primeiro uma grade larga e vai refinando, então dá para rolar antes de tudo chegar. */
export default function Filme({ base, total: qtd, altura = 260, caps, alt, topo = 1, folga = 1.06, atras, frente, ritmo, resposta = 0.16 }: { base: string; total: { d: number; m: number }; altura?: number; caps: Cap[]; alt: string; /** no celular, quanto da altura a imagem ocupa a partir de cima */ topo?: number; /** maior que 1: o filme termina antes da seção */ folga?: number; /** texto que fica atrás do objeto */ atras?: ReactNode; /** quadros recortados do objeto, que passam na frente do texto */ frente?: { d: number; m: number }; /** que fração do filme mostrar em cada ponto da rolagem; sem ele, avança por igual */ ritmo?: number[]; /** quanto do caminho até o quadro certo anda a cada 1/60 s */ resposta?: number }) {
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
    const dir = mob ? "m" : "d", total = qtd[dir], nf = frente?.[dir] ?? 0, cf = telaF.current, gf = cf?.getContext("2d") ?? null;
    // cada quadro baixa comprimido e só é aberto perto da hora, em segundo plano e já no tamanho da tela: a rolagem nunca espera a imagem
    type Fonte = Blob | HTMLImageElement; type Aberto = ImageBitmap | HTMLImageElement; type Par = { m: Aberto; f?: Aberto; v: number };
    const fundoOk = typeof createImageBitmap === "function", fontes: ({ m: Fonte; f?: Fonte } | undefined)[] = new Array(total), pares = new Map<number, Par>(), abrindo = new Set<number>(), F = mob ? 8 : 11, MAX = mob ? 18 : 24;
    let versao = 0, sentido = 1;
    let alvo = 0, atual = 0, suja = true, vivo = true, visivel = true, W = 0, H = 0;
    const mede = () => { const r = c.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2); W = Math.round(r.width * k); H = Math.round(r.height * k); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; if (cf) { cf.width = W; cf.height = H; } versao++; } suja = true; };
    const quadro = (p: number) => { const v = Math.min(1, p * folga); if (!ritmo) return v * (total - 1); const x = v * (ritmo.length - 1), i = Math.min(ritmo.length - 2, Math.floor(x)); return (ritmo[i] + (ritmo[i + 1] - ritmo[i]) * (x - i)) * (total - 1); };
    const suave = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };
    let parte = mob ? topo : 1;
    const pinta = (g: CanvasRenderingContext2D, im: Aberto) => {
      const A = Math.round(H * parte), e = Math.max(W / im.width, A / im.height), w = im.width * e, h = im.height * e;
      if (parte < 1) { g.save(); g.beginPath(); g.rect(0, 0, W, A); g.clip(); }
      g.imageSmoothingQuality = "high"; g.drawImage(im, (W - w) / 2, (A - h) * 0.5, w, h);
      if (parte < 1) g.restore();
    };
    const desenha = () => {
      // sempre um quadro só, o mais próximo já carregado: em voo rápido, fundir dois quadros cria fantasma
      const n = Math.round(atual); let k = -1; pares.forEach((_, i) => { if (k < 0 || Math.abs(i - n) < Math.abs(k - n)) k = i; });
      if (k < 0) return; parte = mob && topo < 1 ? topo + (1 - topo) * suave((atual / (total - 1) - 0.1) / 0.42) : 1; const par = k < 0 ? undefined : pares.get(k)!; if (!par) return; pinta(g, par.m);
      if (gf && fundo.current) {
        const q = atual / Math.max(1, nf - 1); gf.clearRect(0, 0, W, H); if (par.f) pinta(gf, par.f);
        fundo.current.style.opacity = String(1 - suave((q - 0.45) / 0.5)); fundo.current.style.transform = `translate3d(0, ${(-q * H / (c.width / c.clientWidth) * 0.09).toFixed(1)}px, 0) scale(${1 + q * 0.05})`;
      }
      if (parte < 1) { const A = Math.round(H * parte), d = g.createLinearGradient(0, A * 0.72, 0, A); d.addColorStop(0, "rgba(42,7,16,0)"); d.addColorStop(1, "rgb(42,7,16)"); g.fillStyle = d; g.fillRect(0, A * 0.72, W, H); g.fillStyle = "#2a0710"; g.fillRect(0, A - 1, W, H - A + 1); }
    };
    const solta = (x?: Aberto) => { if (x && "close" in x) x.close(); };
    const abre = async (i: number) => {
      const o = fontes[i]; if (!o || abrindo.has(i)) return; abrindo.add(i); const v = versao;
      const um = async (b: Fonte): Promise<Aberto> => {
        if (!(b instanceof Blob)) { await b.decode?.().catch(() => {}); return b; }
        const iw = mob ? 900 : 1920, ih = mob ? 1600 : 1080, e = Math.max(W / iw, H / ih); // encolhe uma vez só, aqui, e desenha 1 para 1
        return e < 0.97 ? createImageBitmap(b, { resizeWidth: Math.round(iw * e), resizeHeight: Math.round(ih * e), resizeQuality: "medium" }).catch(() => createImageBitmap(b)) : createImageBitmap(b);
      };
      try {
        const [m, f] = await Promise.all([um(o.m), o.f ? um(o.f) : undefined]); if (!vivo) { solta(m); solta(f); return; }
        const a = pares.get(i); pares.set(i, { m, f, v }); if (a && a.m !== m) { solta(a.m); solta(a.f); }
        if (pares.size > MAX) { const n = Math.round(atual); [...pares.keys()].sort((x, y) => Math.abs(y - n) - Math.abs(x - n)).slice(0, pares.size - MAX).forEach((x) => { const p = pares.get(x)!; pares.delete(x); solta(p.m); solta(p.f); }); }
        suja = true;
      } catch { fontes[i] = undefined; } finally { abrindo.delete(i); }
    };
    const vizinho = (i: number) => { for (let j = 0; j < total; j++) { if (fontes[i - j]) return i - j; if (fontes[i + j]) return i + j; } return -1; };
    // abre o caminho entre o quadro da tela e o ponto da rolagem; em rolagem rápida, a passos largos
    const prepara = () => {
      const n = Math.round(atual), d = alvo - atual; if (Math.abs(d) > 0.4) sentido = d < 0 ? -1 : 1; const salto = Math.max(1, Math.round(Math.abs(d) / (F - 1)));
      for (let q = -1; q <= F; q++) { if (abrindo.size >= 5) return; const i = q < 0 ? n : q === F ? n - sentido : n + sentido * salto * (q + 1); if (i < 0 || i >= total) continue; const j = vizinho(i); if (j >= 0 && pares.get(j)?.v !== versao) void abre(j); }
    };
    const url = (i: number, x = "") => `${base}/${dir}${x}/${String(i).padStart(3, "0")}.webp?v=3`;
    const baixa = (u: string): Promise<Fonte> => fundoOk ? fetch(u).then((r) => { if (!r.ok) throw new Error(u); return r.blob(); }) : new Promise((r, x) => { const im = new Image(); im.decoding = "async"; im.onload = () => r(im); im.onerror = x; im.src = u; });
    const carrega = async (i: number) => { if (fontes[i] || !vivo) return; try { const [m, f] = await Promise.all([baixa(url(i)), i < nf ? baixa(url(i, "f")) : undefined]); fontes[i] = { m, f }; } catch {} };
    // ordem: primeiro, último, depois a grade vai ficando mais fina
    const ordem: number[] = [0, total - 1]; for (const p of [16, 8, 4, 2, 1]) for (let i = 0; i < total; i += p) if (!ordem.includes(i)) ordem.push(i);
    let chegou: () => void = () => {}; const perto = new Promise<void>((r) => { chegou = r; });
    const longe = new IntersectionObserver(([e]) => { if (e.isIntersecting) { chegou(); longe.disconnect(); } }, { rootMargin: "220% 0px" }); longe.observe(raiz.current!);
    (async () => {
      mede(); await carrega(0); await abre(0); desenha();
      (window as unknown as { __filme?: boolean }).__filme = true; window.dispatchEvent(new Event("filme-pronto"));
      await perto; const fila = ordem.slice(1); await Promise.all(Array.from({ length: mob ? 4 : 6 }, async () => { while (fila.length && vivo) { const i = fila.shift()!; await carrega(i); } }));
    })();
    const passo = () => {
      if (!visivel) return; const d = alvo - atual;
      if (Math.abs(d) > 0.004) { atual += d * (1 - Math.pow(1 - resposta, gsap.ticker.deltaRatio())); suja = true; }
      prepara(); if (suja) { suja = false; desenha(); }
    };
    gsap.ticker.add(passo);
    const st = ScrollTrigger.create({ trigger: raiz.current, start: "top top", end: "bottom bottom", onUpdate: (s) => { alvo = quadro(s.progress); const p = s.progress; let q = -1; caps.forEach((x, i) => { if (p >= x.de && p <= x.ate) q = i; }); setCap(q); } });
    alvo = atual = quadro(st.progress);
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; suja = true; }); io.observe(raiz.current!);
    const ro = new ResizeObserver(mede); ro.observe(c);
    return () => { vivo = false; gsap.ticker.remove(passo); st.kill(); io.disconnect(); longe.disconnect(); ro.disconnect(); pares.forEach((p) => { solta(p.m); solta(p.f); }); pares.clear(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pe, base, qtd.d, qtd.m, topo, folga, frente?.d, frente?.m, ritmo, resposta]);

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
