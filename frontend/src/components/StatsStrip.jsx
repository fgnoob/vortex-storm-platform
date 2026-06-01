import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const STATS = [
  {
    id: 'uptime',
    icon: 'ShieldCheck',
    value: '99.9%',
    label: 'Uptime SLA',
    accent: '#16d5e6',
  },
  {
    id: 'latency',
    icon: 'Zap',
    value: '10ms',
    label: 'Avg Latency',
    accent: '#ff7a59',
  },
  {
    id: 'soc2',
    icon: 'Lock',
    value: 'SOC2',
    label: 'Compliant',
    accent: '#16d5e6',
  },
  {
    id: 'scale',
    icon: 'BarChart3',
    value: 'Proven',
    label: '@ Scale',
    accent: '#ff7a59',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

export default function StatsStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section
      ref={ref}
      className="w-full py-4"
      style={{}}
      aria-label="Platform statistics"
    >
      <div
        className="w-full"
        style={{
          background:
            'linear-gradient(90deg, #10131f 0%, #13172a 50%, #10131f 100%)',
          borderTop: '1px solid rgba(22,213,230,0.10)',
          borderBottom: '1px solid rgba(22,213,230,0.10)',
          boxShadow:
            '0 4px 32px 0 rgba(22,213,230,0.04), 0 1.5px 0 0 rgba(255,122,89,0.04)',
        }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-screen-xl mx-auto px-15 py-4 flex flex-wrap items-center justify-between gap-y-6"
        >
          {STATS.map((stat) => {
            const IconComp = Icons[stat?.icon] || Icons['HelpCircle'];
            const isTeal = stat?.accent === '#16d5e6';

            return (
              <motion.div
                key={stat?.id}
                variants={itemVariants}
                whileHover={{ y: -3, transition: { duration: 0.22, ease: 'easeOut' } }}
                className="flex items-center gap-4 flex-1 min-w-48 px-6 py-5 rounded-2xl group cursor-default"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: `1px solid ${isTeal ? 'rgba(22,213,230,0.12)' : 'rgba(255,122,89,0.10)'}`,
                  boxShadow: isTeal
                    ? '0 2px 16px 0 rgba(22,213,230,0.07)'
                    : '0 2px 16px 0 rgba(255,122,89,0.06)',
                }}
              >
                <div
                  className="flex items-center justify-center w-11 h-11 rounded-xl shrink-0"
                  style={{
                    background: isTeal
                      ? 'rgba(22,213,230,0.10)'
                      : 'rgba(255,122,89,0.10)',
                    border: `1px solid ${isTeal ? 'rgba(22,213,230,0.20)' : 'rgba(255,122,89,0.18)'}`,
                  }}
                >
                  <IconComp
                    size={20}
                    style={{ color: stat?.accent }}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-col">
                  <span
                    data-imagine-id={`statsstrip-${stat?.id}-value`}
                    className="font-mono text-xl font-bold leading-tight tracking-tight text-white"
                  >
                    {stat?.value}
                  </span>
                  <span
                    data-imagine-id={`statsstrip-${stat?.id}-label`}
                    className="font-mono text-xs tracking-widest uppercase mt-0.5"
                    style={{ color: 'rgba(255,255,255,0.42)' }}
                  >
                    {stat?.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
