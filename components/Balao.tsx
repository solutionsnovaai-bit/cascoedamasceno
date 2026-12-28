"use client";
import { useEffect, useRef, useState } from "react";
import { site, zap } from "@/lib/site";

const zapPadrao = zap("Olá! Vim pelo site da Casco & Damasceno e gostaria de conversar com uma advogada.");
import { menosMovimento } from "./Casca";

/** Balão do WhatsApp: um selo de cera, com peso, num canto só dele. A rolagem empurra, o selo gira no embalo, e dá para puxar que ele volta.
 *  Quando um texto ou botão passa pelo canto, ele se encolhe na borda e só mostra o que cabe na margem da página. */
export default function Balao() {
  const a = useRef<HTMLAnchorElement>(null), lente = useRef<SVGGElement>(null), corpo = useRef<HTMLSpanElement>(null);
  const [visto, setVisto] = useState(false), [canto, setCanto] = useState(false);

  useEffect(() => {
    const el = a.current!, quieto = menosMovimento(), fino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    // posição em relação ao canto de baixo, à direita; alvo é onde a mola quer parar
    let x = 0, y = 0, vx = 0, vy = 0, ax = 0, giro = 0, vg = 0, ultY = scrollY, ant = 0, id = 0, mostra = false, dentro = false, sobre = false, livre = 0, olhou = 0, t1 = 0;
    let pega: null | { id: number; px: number; py: number; x: number; y: number; t: number; andou: boolean } = null, imaX = 0, imaY = 0, engole = false;
    const beira = () => parseFloat(getComputedStyle(el).right) || 14;
    const recuo = () => el.offsetWidth + beira() - Math.min(Math.max(20, innerWidth * 0.044) * 0.8, el.offsetWidth * 0.4); // sobra só uma fatia, dentro da margem
    // olha o canto (não a posição do momento): tem letra ou botão passando por ele?
    const ocupado = () => {
      const r = beira(), q = parseFloat(getComputedStyle(el).bottom) || 14, t = el.offsetWidth, f = 10, E = innerWidth - r - t - f, D = innerWidth - r + f, C = innerHeight - q - t - f, B = innerHeight - q + f;
      const cruza = (b: DOMRect) => b.width > 2 && b.right > E && b.left < D && b.bottom > C && b.top < B;
      const some = (n: Element) => !!n.checkVisibility && !n.checkVisibility({ opacityProperty: true, visibilityProperty: true });
      for (const n of document.querySelectorAll("main .bd, main button, main .campo, main input, footer .bd, footer .assina")) if (cruza(n.getBoundingClientRect()) && !some(n)) return true;
      for (const raiz of document.querySelectorAll("main, footer")) {
        const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let t: Node | null;
        while ((t = w.nextNode())) { const n = t.parentElement!; if (!t.nodeValue!.trim() || !cruza(n.getBoundingClientRect()) || some(n)) continue; const g = document.createRange(); g.selectNode(t); for (const b of g.getClientRects()) if (cruza(b)) return true; }
      }
      return false;
    };
    const decide = () => {
      olhou = performance.now(); const o = mostra && ocupado(), t = performance.now(); if (o) livre = 0; else if (!livre) livre = t;
      const quer = o || (dentro && t - livre < 420); if (quer !== dentro) { dentro = quer; setCanto(quer); if (!quieto) vg += quer ? 380 : -380; }
      ax = dentro && !sobre ? recuo() : 0; if (quieto) { x = ax; pinta(); } else acorda();
      clearTimeout(t1); if (dentro && !o) t1 = window.setTimeout(decide, 440);
    };
    const pinta = () => {
      const v = Math.hypot(vx, vy), e = Math.min(0.16, v / 9000), ang = Math.atan2(vy, vx);
      const yy = !pega && y > 0 ? 20 * Math.tanh(y / 32) : y; // para baixo ele cede pouco, para nunca sair da tela
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${yy.toFixed(2)}px, 0)`;
      if (corpo.current) corpo.current.style.transform = e > 0.002 ? `rotate(${ang}rad) scale(${1 + e}, ${1 - e}) rotate(${-ang}rad)` : "";
      lente.current?.setAttribute("transform", `rotate(${giro.toFixed(2)} 170 101)`);
    };
    const passo = (t: number) => {
      const dt = Math.min(0.032, (t - (ant || t - 16)) / 1000); ant = t;
      if (pega) { vg += -vg * 3 * dt; } else {
        vx += ((ax + imaX - x) * 170 - vx * 17) * dt; vy += ((imaY - y) * 170 - vy * 17) * dt; x += vx * dt; y += vy * dt; vg += -vg * 1.5 * dt;
      }
      giro = (giro + vg * dt) % 360; pinta();
      const parado = !pega && Math.abs(vx) + Math.abs(vy) < 0.6 && Math.abs(ax + imaX - x) + Math.abs(imaY - y) < 0.2 && Math.abs(vg) < 1.5;
      if (parado) { x = ax + imaX; y = imaY; vx = vy = vg = 0; pinta(); id = 0; ant = 0; } else id = requestAnimationFrame(passo);
    };
    const acorda = () => { if (!id && !quieto) id = requestAnimationFrame(passo); };

    let t2 = 0;
    const rola = () => {
      const s = scrollY, d = Math.max(-90, Math.min(90, s - ultY)); ultY = s;
      const quer = s > innerHeight * 0.55; if (quer !== mostra) { mostra = quer; setVisto(quer); }
      if (performance.now() - olhou > 110) decide(); clearTimeout(t2); t2 = window.setTimeout(decide, 140);
      if (!pega && mostra) { vy += Math.max(-420, Math.min(420, d * 9)); vy = Math.max(-900, Math.min(900, vy)); vg += d * 5; vg = Math.max(-900, Math.min(900, vg)); acorda(); }
    };
    const entra = () => { sobre = true; decide(); }, saiu = () => { sobre = false; decide(); };
    const desce = (e: PointerEvent) => { if (quieto || e.button) return; pega = { id: e.pointerId, px: e.clientX, py: e.clientY, x, y, t: performance.now(), andou: false }; vx = vy = 0; imaX = imaY = 0; el.setPointerCapture(e.pointerId); acorda(); };
    const move = (e: PointerEvent) => {
      if (pega && e.pointerId === pega.id) {
        const dx = e.clientX - pega.px, dy = e.clientY - pega.py; if (!pega.andou && Math.hypot(dx, dy) < 7) return; if (!pega.andou) { pega.andou = true; el.classList.add("puxa"); }
        const t = performance.now(), dt = Math.max(8, t - pega.t) / 1000, nx = pega.x + dx, ny = pega.y + dy; vx = vx * 0.6 + ((nx - x) / dt) * 0.4; vy = vy * 0.6 + ((ny - y) / dt) * 0.4; vg += (nx - x) * 4; x = nx; y = ny; pega.t = t; return;
      }
      if (!fino || pega) return; // ímã: o balão chega perto do cursor
      const b = el.getBoundingClientRect(), dx = e.clientX - (b.left + b.width / 2 - (x - ax)), dy = e.clientY - (b.top + b.height / 2 - y), d = Math.hypot(dx, dy), p = d < 130 ? 0.3 : 0;
      if (p || imaX || imaY) { imaX = dx * p; imaY = dy * p; acorda(); }
    };
    const solta = (e: PointerEvent) => {
      if (!pega || e.pointerId !== pega.id) return; const andou = pega.andou; if (performance.now() - pega.t > 90) vx = vy = 0; pega = null; el.classList.remove("puxa"); if (!andou) return;
      engole = true; setTimeout(() => { engole = false; }, 60); acorda();
    };
    const clica = (e: MouseEvent) => { if (engole) { e.preventDefault(); e.stopPropagation(); } };
    const muda = () => decide();
    const segura = (e: Event) => e.preventDefault();

    const ronda = window.setInterval(() => { if (mostra && !document.hidden) decide(); }, 450); // frase que surge com a página parada
    rola(); if (fino) { el.addEventListener("pointerenter", entra); el.addEventListener("pointerleave", saiu); } el.addEventListener("focus", entra); el.addEventListener("blur", saiu); addEventListener("scroll", rola, { passive: true }); addEventListener("resize", muda); addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerdown", desce); el.addEventListener("pointerup", solta); el.addEventListener("pointercancel", solta); el.addEventListener("click", clica); el.addEventListener("dragstart", segura);
    return () => { cancelAnimationFrame(id); clearInterval(ronda); clearTimeout(t1); clearTimeout(t2); el.removeEventListener("pointerenter", entra); el.removeEventListener("pointerleave", saiu); el.removeEventListener("focus", entra); el.removeEventListener("blur", saiu); removeEventListener("scroll", rola); removeEventListener("resize", muda); removeEventListener("pointermove", move); el.removeEventListener("pointerdown", desce); el.removeEventListener("pointerup", solta); el.removeEventListener("pointercancel", solta); el.removeEventListener("click", clica); el.removeEventListener("dragstart", segura); };
  }, []);

  return (
    <a ref={a} className={`balao${visto ? " on" : ""}${canto ? " canto" : ""}`} href={zapPadrao} target="_blank" rel="noopener noreferrer" tabIndex={visto ? 0 : -1} aria-label={`Chamar no WhatsApp, ${site.whatsappLabel}`} draggable={false}>
      <span className="bl-corpo" ref={corpo}>
        <svg className="bl-lente" viewBox="86 17 168 168" aria-hidden="true"><defs><radialGradient id="cera" cx=".38" cy=".3" r=".85"><stop offset="0" stopColor="#a52b43" /><stop offset=".55" stopColor="#7a1730" /><stop offset="1" stopColor="#4f0d1e" /></radialGradient></defs><g ref={lente}><path d="M254.0 101.0L254.7 105.4L254.3 109.9L252.9 114.1L250.7 118.1L248.0 121.9L245.4 125.5L243.3 129.1L241.8 133.0L240.6 137.0L239.4 141.1L237.8 145.0L235.5 148.6L232.5 151.6L229.0 154.1L225.3 156.3L221.7 158.4L218.3 160.6L215.1 163.1L212.0 165.7L208.8 168.3L205.5 170.7L202.0 172.9L198.4 174.9L194.7 177.0L191.0 179.3L187.2 181.8L183.2 184.2L179.0 186.2L174.5 187.2L170.0 187.0L165.6 185.5L161.4 182.9L157.5 179.8L153.9 176.7L150.4 174.2L146.8 172.5L143.0 171.3L139.1 170.4L135.1 169.5L131.2 168.2L127.4 166.6L123.8 164.6L120.2 162.5L116.6 160.3L112.9 158.1L109.3 155.7L105.9 152.9L103.1 149.6L101.0 145.8L99.4 141.8L98.2 137.6L97.0 133.5L95.4 129.6L93.4 125.9L91.2 122.1L89.2 118.2L87.7 114.0L87.3 109.7L88.0 105.3L89.6 101.0L91.7 96.9L93.8 93.0L95.4 89.2L96.5 85.4L97.2 81.5L97.7 77.5L98.3 73.5L99.1 69.4L100.1 65.4L101.2 61.3L102.3 57.0L103.4 52.6L104.7 48.2L106.5 43.8L109.1 40.1L112.5 37.1L116.7 35.1L121.4 34.1L126.2 33.5L130.8 33.1L135.0 32.3L138.8 31.0L142.4 29.2L146.0 27.1L149.7 25.2L153.6 23.7L157.6 22.9L161.8 22.7L165.9 22.7L170.0 22.7L174.1 22.5L178.3 22.3L182.5 22.3L186.7 22.6L190.8 23.5L194.8 24.8L198.7 26.3L202.6 27.8L206.7 29.0L211.0 30.1L215.4 31.1L219.7 32.5L223.7 34.7L226.9 37.8L229.1 41.9L230.5 46.5L231.4 51.3L232.1 55.9L233.1 60.0L234.6 63.7L236.5 67.1L238.8 70.3L241.2 73.7L243.4 77.2L245.3 80.8L247.2 84.6L249.0 88.5L250.8 92.5L252.6 96.7Z" fill="url(#cera)" /></g><circle cx="170" cy="101" r="60" fill="#6d1428" stroke="#8f2438" strokeWidth="2.5" /></svg>
        <svg className="bl-zap" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
      </span>
      <span className="bl-fala" aria-hidden="true">Fala com a gente</span>
    </a>
  );
}
