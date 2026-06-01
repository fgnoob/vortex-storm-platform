/**
 * variant: "primary" | "accent" | "neutral" | "success"
 * Small pill badge for labels, tags, status indicators.
 */
export default function Badge({ children, variant = 'primary', className = '' }) {
  const variants = {
    primary: 'bg-[#16d5e6]/10 text-[#16d5e6] border border-[#16d5e6]/20',
    accent:  'bg-[#ff7a59]/10 text-[#ff7a59] border border-[#ff7a59]/20',
    neutral: 'bg-white/5 text-white/60 border border-white/10',
    success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-medium tracking-wide ${variants[variant] ?? variants.primary} ${className}`}
    >
      {children}
    </span>
  );
}
