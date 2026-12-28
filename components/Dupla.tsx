"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import m from "@/lib/marca.json";
import { menosMovimento } from "./Casca";

const FUNDO = "#f4ece0", BORDO = "#6d1428";
const cl = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const io = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const out = (t: number) => 1 - Math.pow(1 - t, 4);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Solta = { x: number; y: number; w: number; r: number; v: number; f?: number };
// os dois retratos: centro em fração da tela, largura e proporção
const RET_D: Solta[] = [{ x: 0.3, y: 0.52, w: 0.255, r: 0.75, v: 0 }, { x: 0.7, y: 0.6, w: 0.255, r: 0.75, v: 0 }];
const RET_M: Solta[] = [{ x: 0.3, y: 0.27, w: 0.5, r: 0.75, v: 0 }, { x: 0.7, y: 0.55, w: 0.5, r: 0.75, v: 0 }];
const EXT_D: Solta[] = [{ x: 0.075, y: 0.24, w: 0.125, r: 0.96, v: 0.8, f: 1 }, { x: 0.925, y: 0.22, w: 0.13, r: 1, v: 1.1, f: 1 }, { x: 0.09, y: 1.02, w: 0.16, r: 1, v: 1.5, f: 1 }, { x: 0.92, y: 1.12, w: 0.16, r: 1, v: 1.9, f: 1 }, { x: 0.5, y: 1.3, w: 0.15, r: 1.028, v: 2.3 }];
const EXT_M: Solta[] = [{ x: 0.85, y: 0.13, w: 0.32, r: 0.96, v: 0.9, f: 1 }, { x: 0.17, y: 1.26, w: 0.34, r: 1, v: 1.3, f: 1 }, { x: 0.82, y: 1.16, w: 0.36, r: 1, v: 1.8, f: 1 }];
const FOTOS = ["/fotos/camila.webp", "/fotos/luana.webp"], SOLTAS = ["temis", "relogio", "aliancas", "autos", "caderno"].map((n) => `/fotos/p/${n}.webp`);
// caixa de cada letra dentro do monograma
const CX = [{ x: 0, y: 0, w: 702, h: 772 }, { x: 246, y: 254, w: 657, h: 746 }];

/** Os dois retratos se encontram, viram o C e o D, e o logo se completa. */
export default function Dupla() {
  const raiz = useRef<HTMLElement>(null), tela = useRef<HTMLCanvasElement>(null), f1 = useRef<HTMLDivElement>(null), f2 = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const c = tela.current!, g = c.getContext("2d")!, off = document.createElement("canvas"), o = off.getContext("2d")!;
    let W = 0, H = 0, k = 1, mob = false, alvo = 0, p = 0, suja = true, ve = false, mx = 0, my = 0, ax = 0, ay = 0, ims: HTMLImageElement[] = [], xs: HTMLImageElement[] = [];
    const L = [new Path2D(m.C), new Path2D(m.D)], N = m.nome.map((l) => new Path2D(l.d)), S = m.sub.map((l) => new Path2D(l.d));
    const carrega = () => { if (ims.length) return; const f = (s: string) => { const i = new Image(); i.decoding = "async"; i.onload = () => { suja = true; }; i.src = s; return i; }; ims = FOTOS.map(f); xs = SOLTAS.map(f); };
    const mede = () => { const r = c.getBoundingClientRect(); W = r.width; H = r.height; k = Math.min(devicePixelRatio || 1, 2); mob = W <= 860 && H > W; c.width = off.width = Math.round(W * k); c.height = off.height = Math.round(H * k); suja = true; };
    const foto = (q: CanvasRenderingContext2D, im: HTMLImageElement | undefined, x: number, y: number, w: number, h: number, zoom = 1, topo = 0.5, lado = 0.5) => {
      if (!im?.complete || !im.naturalWidth) { q.fillStyle = "#dccdb9"; q.fillRect(x, y, w, h); return; }
      const e = Math.max(w / im.naturalWidth, h / im.naturalHeight) * zoom, sw = w / e, sh = h / e; q.drawImage(im, (im.naturalWidth - sw) * lado, (im.naturalHeight - sh) * topo, sw, sh, x, y, w, h);
    };
    const pinta = () => {
      g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = FUNDO; g.fillRect(0, 0, W, H);
      const cam = io(cl((p - 0.62) / 0.14));
      const sA = Math.min((H * 0.8) / 1000, (W * 0.84) / m.w), sB = Math.min((H * 0.6) / m.totH, (W * 0.86) / m.totW), s = mix(sA, sB, cam);
      // canto do monograma: primeiro centrado sozinho, depois no lugar dele dentro do logo
      const ox = mix(W / 2 - (m.w * sA) / 2, W / 2 - (m.totW * sB) / 2 + m.mx * sB, cam), oy = mix(H / 2 - 500 * sA, H * 0.4 - (m.totH * sB) / 2, cam);
      (mob ? EXT_M : EXT_D).forEach((e, i) => { const w = e.w * W, h = w / e.r, x = e.x * W - w / 2 + ax * (14 + i * 6), y = e.y * H - h / 2 - p * e.v * H * 3.1 + ay * (10 + i * 4); if (y > H + 10 || y + h < -10) return; foto(g, xs[i], x, y, w, h, 1, 0.5, e.f ?? 0.5); });
      const R = mob ? RET_M : RET_D;
      for (let i = 0; i < 2; i++) {
        const r = R[i], b = CX[i], t = io(cl((p - 0.07 - i * 0.02) / 0.3)), corte = cl((p - 0.33 - i * 0.025) / 0.2), cheia = io(cl((p - 0.57 - i * 0.02) / 0.1));
        const w0 = mob ? r.w * W : Math.min(r.w * W, H * 0.6 * r.r), h0 = w0 / r.r, x0 = r.x * W - w0 / 2 + ax * (22 - i * 40), y0 = r.y * H - h0 / 2 + (1 - out(cl(p / 0.06 + 0.4))) * 60 + ay * 14;
        const x = mix(x0, ox + b.x * s, t), y = mix(y0, oy + b.y * s, t), w = mix(w0, b.w * s, t), h = mix(h0, b.h * s, t), topo = mix(0.5, 0.2, t);
        if (corte <= 0) { foto(g, ims[i], x, y, w, h, 1.03, topo); continue; }
        // a foto se recolhe até sobrar só a letra: o contorno engrossado encolhe até zero
        o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = "source-over"; o.clearRect(0, 0, off.width, off.height);
        o.setTransform(k * s, 0, 0, k * s, k * ox, k * oy); o.fillStyle = "#000"; o.fill(L[i], "evenodd"); const e = 760 * Math.pow(1 - io(corte), 1.6);
        if (e > 0.6) { o.strokeStyle = "#000"; o.lineWidth = e; o.lineJoin = o.lineCap = "round"; o.stroke(L[i]); }
        o.setTransform(k, 0, 0, k, 0, 0); o.globalCompositeOperation = "source-in"; if (cheia < 1) foto(o, ims[i], x, y, w, h, 1.03, topo); else { o.fillStyle = BORDO; o.fillRect(x - 2, y - 2, w + 4, h + 4); }
        if (cheia > 0 && cheia < 1) { o.globalCompositeOperation = "source-atop"; o.fillStyle = BORDO; o.fillRect(x - 2, y + h * (1 - cheia) - 1, w + 4, h * cheia + 3); }
        g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(off, 0, 0); g.setTransform(k, 0, 0, k, 0, 0);
      }
      if (p > 0.7) {
        g.save(); g.translate(W / 2 - (m.totW * sB) / 2, H * 0.4 - (m.totH * sB) / 2 + m.ny * sB); g.scale(sB, sB); g.beginPath(); g.rect(-20, -6, m.totW + 40, m.nomeH + 16); g.clip(); g.fillStyle = BORDO;
        N.forEach((d, i) => { const t = out(cl((p - 0.725 - Math.abs(i - 7) * 0.007) / 0.1)); if (t <= 0) return; g.save(); g.translate(0, m.nomeH * 1.25 * (1 - t)); g.fill(d); g.restore(); }); g.restore();
        const q = cl((p - 0.81) / 0.07);
        if (q > 0) { g.save(); g.globalAlpha = q; g.translate(W / 2 - (m.subW * sB) / 2, H * 0.4 - (m.totH * sB) / 2 + m.sy * sB + (1 - out(q)) * 14); g.scale(sB, sB); g.fillStyle = BORDO; S.forEach((d) => g.fill(d)); g.restore(); }
      }
      if (f1.current) { f1.current.style.opacity = String(1 - cl((p - 0.07) / 0.1)); f1.current.style.transform = `translateY(${-p * 160}px)`; }
      if (f2.current) { const q = cl((p - 0.85) / 0.07); f2.current.style.opacity = String(q); f2.current.style.transform = `translateY(${(1 - out(q)) * 28}px)`; }
    };
    const passo = () => {
      if (!ve) return; const d = alvo - p; if (Math.abs(d) > 0.00015) { p += d * 0.16; suja = true; }
      if (p < 0.4 && (Math.abs(mx - ax) > 0.002 || Math.abs(my - ay) > 0.002)) { ax += (mx - ax) * 0.06; ay += (my - ay) * 0.06; suja = true; }
      if (suja) { suja = false; pinta(); }
    };
    const quieto = menosMovimento(); mede(); if (quieto) { p = 1; carrega(); pinta(); }
    const st = quieto ? null : ScrollTrigger.create({ trigger: raiz.current, start: "top top", end: "bottom bottom", onUpdate: (q) => { alvo = q.progress; } });
    const ob = new IntersectionObserver(([e]) => { ve = e.isIntersecting && !quieto; if (e.isIntersecting) carrega(); suja = true; }, { rootMargin: "80% 0px" }); ob.observe(raiz.current!);
    const ro = new ResizeObserver(() => { mede(); if (quieto) pinta(); }); ro.observe(c);
    const mv = (e: PointerEvent) => { if (e.pointerType === "mouse") { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; } };
    addEventListener("pointermove", mv); gsap.ticker.add(passo);
    return () => { st?.kill(); ob.disconnect(); ro.disconnect(); removeEventListener("pointermove", mv); gsap.ticker.remove(passo); };
  }, []);
  return (
    <section className="dupla creme" ref={raiz} data-tom="claro" data-livre>
      <div className="palco">
        <canvas ref={tela} role="img" aria-label="Os retratos da Dra. Camila Casco e da Dra. Luana Damasceno se encontram e formam o logo do escritório" />
        <div className="fala" ref={f1}><h2 className="t2">Duas advogadas.</h2></div>
        <div className="fala2" ref={f2}><p className="t3">Um escritório só.</p></div>
      </div>
    </section>
  );
}
