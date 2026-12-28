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
      const t = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none reset" } });
      gsap.set(".tr", { strokeDasharray: 1, strokeDashoffset: 1 });
      t.to(".tr-c", { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut" }, 0).to(".tr-h", { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }, 0.6).to(".tr-b", { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, 0.95)
        .from(".nl", { yPercent: 130, duration: 0.9, ease: "power4.out", stagger: { each: 0.035, from: "center" } }, 1.05).from(".sb", { autoAlpha: 0, y: 14, duration: 0.9, ease: "power3.out" }, 1.75);
    }, el);
    return () => c.revert();
  }, []);
  return <div className="assina" ref={r}><CD id="ass" traco /><Nome className="nn" /><Sub className="sb" /></div>;
}
