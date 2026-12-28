import m from "@/lib/marca.json";

/** Monograma CD. Com `traco`, as letras são escritas por uma máscara que acompanha o desenho de cada uma. */
export function CD({ className, id = "cd", traco = false }: { className?: string; id?: string; traco?: boolean }) {
  return (
    <svg className={className} viewBox={`-6 -6 ${m.w + 12} 1012`} fill="currentColor" aria-hidden="true">
      {traco && <defs>
        <mask id={`${id}-c`} maskUnits="userSpaceOnUse" x="-60" y="-60" width="1030" height="1130"><path className="tr tr-c" pathLength={1} d="M735 -10C690 90 600 25 430 10C170 -10 30 190 32 390C34 590 200 770 420 765C560 762 640 690 672 560" fill="none" stroke="#fff" strokeWidth="190" /></mask>
        <mask id={`${id}-d`} maskUnits="userSpaceOnUse" x="-60" y="-60" width="1030" height="1130"><path className="tr tr-h" pathLength={1} d="M364 1030L364 230" fill="none" stroke="#fff" strokeWidth="250" /><path className="tr tr-b" pathLength={1} d="M400 262C720 220 868 430 868 630C868 830 720 1030 400 1000" fill="none" stroke="#fff" strokeWidth="200" /></mask>
      </defs>}
      <path d={m.C} mask={traco ? `url(#${id}-c)` : undefined} /><path d={m.D} fillRule="evenodd" mask={traco ? `url(#${id}-d)` : undefined} />
    </svg>
  );
}

/** Nome por extenso, letra a letra. */
export function Nome({ className }: { className?: string }) {
  return <svg className={className} viewBox={`0 -4 ${m.nomeW} ${m.nomeH + 8}`} fill="currentColor" aria-hidden="true">{m.nome.map((l, i) => <path className="nl" key={i} d={l.d} />)}</svg>;
}

/** Assinatura do escritório: "Advogadas Associadas". */
export function Sub({ className }: { className?: string }) {
  return <svg className={className} viewBox={`0 -4 ${m.subW} ${m.subH + 8}`} fill="currentColor" aria-hidden="true">{m.sub.map((l, i) => <path className="sl" key={i} d={l.d} />)}</svg>;
}
