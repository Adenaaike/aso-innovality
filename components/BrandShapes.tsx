import { SYMBOL } from "@/components/Logo";
export function BigSymbol({ className = "" }: { className?: string }) {
  return <svg aria-hidden viewBox="0 0 240 330" className={className} fill="currentColor"><path d={SYMBOL} /></svg>;
}
// Every second row moves half a step; one symbol in five takes the accent
export function Pattern({ rows, cols, id, base, spark, size = 44 }: { rows: number; cols: number; id: string; base: string; spark: string; size?: number }) {
  const w = size, h = (size * 330) / 240, gx = h * 0.4, items = [];
  for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++)
    items.push(<use key={`${r}-${c}`} href={`#${id}`} x={0} y={0} fill={(c + r * 2 + 10) % 5 === 0 ? spark : base}
      transform={`translate(${c * (w + gx) + (r % 2 ? (w + gx) / 2 : 0)} ${r * (h + gx)}) scale(${w / 240})`} />);
  return <svg aria-hidden width="100%" height={rows * (h + gx) - gx} className="block" preserveAspectRatio="xMinYMin slice"><defs><path id={id} d={SYMBOL} /></defs>{items}</svg>;
}
