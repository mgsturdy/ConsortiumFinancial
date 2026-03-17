export function TypeSpecimen({
  headingFont,
  bodyFont,
  headingName,
  bodyName,
  accentColor,
}: {
  headingFont: string;
  bodyFont: string;
  headingName: string;
  bodyName: string;
  accentColor: string;
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] mb-2" style={{ color: accentColor }}>
          Heading — {headingName}
        </p>
        <p className={`${headingFont} text-4xl lg:text-5xl`}>
          Your financial team, together.
        </p>
        <p className={`${headingFont} text-2xl mt-2 opacity-70`}>
          Wealth Management & Advisory
        </p>
      </div>
      <div>
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] mb-2" style={{ color: accentColor }}>
          Body — {bodyName}
        </p>
        <p className={`${bodyFont} text-base leading-relaxed opacity-80`}>
          Consortium Financial brings together experienced professionals across wealth management, tax planning, insurance, and estate strategy. We believe financial guidance should be clear, collaborative, and built around your life — not the other way around.
        </p>
      </div>
      <div>
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] mb-2" style={{ color: accentColor }}>
          Pull Quote
        </p>
        <blockquote className={`${headingFont} text-xl italic border-l-2 pl-4 opacity-80`} style={{ borderColor: accentColor }}>
          &ldquo;Someone is sitting in the shade today because someone planted a tree a long time ago.&rdquo;
        </blockquote>
      </div>
    </div>
  );
}
