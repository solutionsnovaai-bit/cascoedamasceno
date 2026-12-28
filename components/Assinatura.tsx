"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { menosMovimento } from "./Casca";
import { CD, Nome, Sub } from "./marca";

/** Assinatura do rodapé: o CD se escreve e o nome sobe letra por letra. */
export default function Assinatura() {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = r.current; if (!el || menosMovimento()) return; gsap.registerPlugin(ScrollTrigger);
    const c = gsap.context(() => {
      const t = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 96%", toggleActions: "play none none reset" } });
      gsap.set(".tr", { strokeDasharray: 1, strokeDashoffset: 1 });
      t.to(".tr-c", { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, 0).to(".tr-h", { strokeDashoffset: 0, duration: 0.35, ease: "power2.inOut" }, 0.25).to(".tr-b", { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, 0.4)
        .from(".nl", { yPercent: 130, duration: 0.9, ease: "power4.out", stagger: { each: 0.02, from: "center" } }, 0.35).from(".sb", { autoAlpha: 0, y: 14, duration: 0.9, ease: "power3.out" }, 0.7);
    }, el);
    return () => c.revert();
  }, []);
  return <div className="assina" ref={r}><CD id="ass" traco /><Nome className="nn" /><Sub className="sb" /></div>;
}
