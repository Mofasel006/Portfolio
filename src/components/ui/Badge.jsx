export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-text-secondary transition-all duration-300 hover:border-accent/30 hover:bg-accent/10 hover:text-accent ${className}`}
    >
      {children}
    </span>
  );
}
