export function ColorSwatch({
  color,
  name,
  hex,
}: {
  color: string;
  name: string;
  hex: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-16 h-16 rounded-full border border-white/10"
        style={{ backgroundColor: color }}
      />
      <span className="text-xs font-medium">{name}</span>
      <span className="text-[10px] font-mono uppercase tracking-wider opacity-60">
        {hex}
      </span>
    </div>
  );
}
