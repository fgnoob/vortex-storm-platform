import { motion } from 'framer-motion';

/**
 * Wraps a page section with consistent max-width, padding, and mount animation.
 * radialGlow: boolean – adds a soft teal radial ambient at top-center
 */
export default function SectionWrapper({
  children,
  id,
  className = '',
  radialGlow = false,
  glowColor = '#16d5e6',
  as: Tag = 'section',
}) {
  return (
    <Tag id={id} className={`relative w-full overflow-hidden ${className}`}>
      {radialGlow && (
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-30"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${glowColor}44 0%, transparent 70%)`,
          }}
        />
      )}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-7xl mx-auto px-6 py-20"
      >
        {children}
      </motion.div>
    </Tag>
  );
}
