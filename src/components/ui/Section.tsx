export function Section({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section className={`py-20 lg:py-28 ${className}`} style={style}>
      {children}
    </section>
  );
}
