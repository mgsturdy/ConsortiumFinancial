export function Card({
  children,
  className = "",
  href,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
}) {
  const baseClasses =
    "border border-[var(--s12-border)] rounded-sm p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`block ${baseClasses} ${className}`}
      >
        {children}
      </a>
    );
  }

  return <div className={`${baseClasses} ${className}`}>{children}</div>;
}
