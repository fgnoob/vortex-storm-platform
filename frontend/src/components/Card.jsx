import { motion } from 'framer-motion';

/**
 * variant: "default" | "glow" | "terminal"
 * glow color follows primary teal unless glowColor prop overrides
 */
export default function Card({
  children,
  variant = 'default',
  glowColor = '#16d5e6',
  className = '',
  animate = false,
  delay = 0,
}) {
  const base = 'relative rounded-[18px] overflow-hidden';

  const variants = {
    default: {
      style: { background: '#131620', border: '1px solid rgba(255,255,255,0.07)' },
      shadow: '0 4px 24px rgba(0,0,0,0.4)',
    },
    glow: {
      style: { background: '#131620', border: `1px solid ${glowColor}33` },
      shadow: `0 4px 32px rgba(0,0,0,0.5), 0 0 24px ${glowColor}22`,
    },
    terminal: {
      style: {
        background: 'linear-gradient(135deg,#0d0f1a 60%,#10131f)',
        border: '1px solid rgba(22,213,230,0.15)',
      },
      shadow: '0 8px 40px rgba(0,0,0,0.6), 0 0 32px rgba(22,213,230,0.08)',
    },
  };

  const v = variants[variant] ?? variants.default;

  const el = (
    <div
      className={`${base} ${className}`}
      style={{ ...v.style, boxShadow: v.shadow }}
    >
      {/* Subtle radial ambient inside card */}
      {variant !== 'default' && (
        <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-20"
          style={{ background: `radial-gradient(circle, ${glowColor}40, transparent 70%)` }} />
      )}
      {children}
    </div>
  );

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
      >
        {el}
      </motion.div>
    );
  }

  return el;
}
