/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";

/** Foto em três tamanhos: o aparelho baixa só o que a tela dele precisa. */
export default function Im({ src, alt, pos, prio, sizes = "100vw", style, className }: { src: string; alt: string; pos?: string; prio?: boolean; sizes?: string; style?: CSSProperties; className?: string }) {
  const n = src.replace("/fotos/", "");
  return <img className={className} src={`/fotos/m/${n}`} srcSet={`/fotos/p/${n} 800w, /fotos/m/${n} 1400w, /fotos/${n} 2200w`} sizes={sizes} alt={alt} loading={prio ? "eager" : "lazy"} fetchPriority={prio ? "high" : undefined} decoding="async" style={{ objectPosition: pos, ...style }} />;
}
