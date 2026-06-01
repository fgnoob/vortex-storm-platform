import { motion } from 'framer-motion';

/**
 * variant: "primary" | "secondary" | "ghost"
 * size: "sm" | "md" | "lg"
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  type = 'button',
  shimmer = false,
}) {
  const base = 'relative overflow-hidden inline-flex items-center justify-center font-semibold transition-all duration-200 rounded-full select-none focus:outline-none';

  const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
  };

  const variants = {
    primary: {
      className: 'text-[#0b0d14] hover:opacity-90 hover:shadow-[0_0_24px_#16d5e6aa] active:scale-95',
      style: { background: '#16d5e6' },
    },
    secondary: {
      className: 'text-[#0b0d14] hover:opacity-90 hover:shadow-[0_0_24px_#ff7a59aa] active:scale-95',
      style: { background: '#ff7a59' },
    },
    ghost: {
      className: 'text-white/80 border border-white/10 hover:border-[#16d5e6]/50 hover:text-[#16d5e6] hover:bg-[#16d5e6]/5 active:scale-95',
      style: {},
    },
  };

  const v = variants[variant] ?? variants.primary;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.95 }}
      className={`${base} ${sizes[size]} ${v.className} ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      style={v.style}
    >
      {shimmer && (
        <span
          className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite]"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)',
          }}
        />
      )}
      {children}
    </motion.button>
  );
}
