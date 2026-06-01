import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const CODE_LINES = [
  { text: 'import { HydraAuth } from \'@hydra/auth-sdk\';', color: '#a8b4d0' },
  { text: '', color: '#a8b4d0' },
  { text: 'const auth = new HydraAuth({', color: '#ffffff' },
  { text: '  clientId: \'hyd_live_k9x2m8p\',', color: '#16d5e6' },
  { text: '  licenseKey: process.env.HYDRA_KEY,', color: '#16d5e6' },
  { text: '  region: \'us-east-1\',', color: '#16d5e6' },
  { text: '});', color: '#ffffff' },
  { text: '', color: '#a8b4d0' },
  { text: 'const session = await auth.verify({', color: '#ffffff' },
  { text: '  token: req.headers.authorization,', color: '#ff7a59' },
  { text: '  scopes: [\'read\', \'write\'],', color: '#ff7a59' },
  { text: '});', color: '#ffffff' },
  { text: '', color: '#a8b4d0' },
  { text: '// ✓ session.userId: usr_8f2a9c1d', color: '#4ade80' },
  { text: '// ✓ session.license: active | enterprise', color: '#4ade80' },
];

const METRICS = [
  { label: 'Uptime', value: '99.99%' },
  { label: 'Latency', value: '<12ms' },
  { label: 'Requests/mo', value: '4.2B+' },
];

function TerminalBlock() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);
  const intervalRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= CODE_LINES.length) {
          clearInterval(intervalRef.current);
          return prev;
        }
        return prev + 1;
      });
    }, 90);
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    cursorRef.current = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 530);
    return () => clearInterval(cursorRef.current);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
      className="relative rounded-2xl overflow-hidden"
    >
      <div className="absolute -inset-px rounded-2xl" style={{background: 'linear-gradient(135deg, #16d5e622 0%, #ff7a5914 60%, #16d5e608 100%)'}} />
      <div className="absolute -top-24 -right-16 w-80 h-80 rounded-full opacity-20 blur-3xl pointer-events-none" style={{background: 'radial-gradient(circle, #16d5e6 0%, transparent 70%)'}} />
      <div className="absolute -bottom-16 -left-10 w-60 h-60 rounded-full opacity-15 blur-3xl pointer-events-none" style={{background: 'radial-gradient(circle, #ff7a59 0%, transparent 70%)'}} />

      <div className="relative z-10 rounded-2xl border border-white/10 overflow-hidden" style={{background: 'linear-gradient(160deg, #0f1220 0%, #0b0d14 100%)', boxShadow: '0 8px 40px 0 #16d5e620, 0 2px 8px 0 #00000080'}}>
        <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/8" style={{background: '#12151f'}}>
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
          <span className="w-3 h-3 rounded-full bg-green-400/80" />
          <span className="ml-3 text-xs font-mono tracking-widest text-white/30 select-none">hydra-auth — sdk-quickstart.ts</span>
        </div>

        <div className="px-6 py-5 min-h-64 font-mono text-sm leading-7">
          {CODE_LINES.slice(0, visibleLines).map((line, idx) => (
            <div key={idx} className="flex">
              <span className="select-none text-white/20 w-7 shrink-0 text-right mr-4 text-xs leading-7">{idx + 1}</span>
              <span style={{ color: line.color }}>{line.text || '\u00a0'}</span>
            </div>
          ))}
          {visibleLines < CODE_LINES.length && (
            <div className="flex">
              <span className="select-none text-white/20 w-7 shrink-0 text-right mr-4 text-xs leading-7">{visibleLines + 1}</span>
              <span className="inline-block w-2.5 h-5 align-middle" style={{ background: cursorVisible ? '#16d5e6' : 'transparent', borderRadius: 2 }} />
            </div>
          )}
        </div>

        <div className="flex items-center gap-6 px-6 py-3.5 border-t border-white/8" style={{background: '#0e1119'}}>
          {METRICS.map((m, i) => (
            <div key={i} className="flex flex-col">
              <span data-imagine-id={`heroterminal-metric-${i}-value`} className="text-xs font-mono font-bold" style={{ color: '#16d5e6' }}>{m?.value}</span>
              <span data-imagine-id={`heroterminal-metric-${i}-label`} className="text-xs text-white/30 mt-0.5">{m?.label}</span>
            </div>
          ))}
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span data-imagine-id="heroterminal-status" className="text-xs text-white/40 font-mono">live</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function HeroTerminal({ onGetStarted, onDocs }) {
  const ArrowRight = Icons['ArrowRight'] || Icons['HelpCircle'];
  const BookOpen = Icons['BookOpen'] || Icons['HelpCircle'];
  const Zap = Icons['Zap'] || Icons['HelpCircle'];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: '#0b0d14', zIndex: 20, paddingTop: '80px', paddingBottom: '80px' }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background: 'radial-gradient(circle, #16d5e6 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl" style={{ background: 'radial-gradient(circle, #ff7a59 0%, transparent 70%)' }} />
        <div
          className="absolute inset-0 opacity-3"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto px-6 md:px-10 lg:px-16" style={{ maxWidth: '1320px' }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-7"
          >
            <motion.div variants={itemVariants}>
              <span
                data-imagine-id="heroterminal-badge"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-semibold tracking-widest uppercase border border-white/10"
                style={{ background: '#16d5e610', color: '#16d5e6' }}
              >
                <Zap size={11} />
                Developer-First Auth SDK
              </span>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h1
                data-imagine-id="heroterminal-headline"
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight"
                style={{ fontFamily: '\'Roobert UI\', sans-serif', letterSpacing: '-0.02em' }}
              >
                Authentication &amp;{' '}
                <span style={{ color: '#16d5e6' }}>License Management</span>{' '}
                for Developers
              </h1>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p
                data-imagine-id="heroterminal-subtext"
                className="text-base md:text-lg leading-relaxed"
                style={{ color: '#8a9bb5', maxWidth: '480px' }}
              >
                Secure, scalable auth and license enforcement — built for modern devs. Drop in the SDK, ship in minutes, sleep at night.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-1">
              <motion.button
                data-imagine-id="heroterminal-cta-primary"
                onClick={() => onGetStarted?.()}
                className="inline-flex items-center gap-2.5 font-semibold text-sm px-8 py-4 rounded-full transition-all duration-200"
                style={{
                  background: '#16d5e6',
                  color: '#0b0d14',
                  borderRadius: '999px',
                  fontFamily: 'sans-serif',
                  boxShadow: '0 0 0 0 #16d5e640',
                }}
                whileHover={{
                  scale: 1.04,
                  boxShadow: '0 0 28px 6px #16d5e650',
                }}
                whileTap={{ scale: 0.97 }}
              >
                Get Started Free
                <ArrowRight size={16} />
              </motion.button>

              <motion.button
                data-imagine-id="heroterminal-cta-secondary"
                onClick={() => onDocs?.()}
                className="inline-flex items-center gap-2.5 font-semibold text-sm px-8 py-4 rounded-full border transition-all duration-200"
                style={{
                  borderColor: '#ff7a59',
                  color: '#ff7a59',
                  background: 'transparent',
                  borderRadius: '999px',
                }}
                whileHover={{
                  scale: 1.04,
                  background: '#ff7a5910',
                  boxShadow: '0 0 20px 2px #ff7a5930',
                }}
                whileTap={{ scale: 0.97 }}
              >
                <BookOpen size={15} />
                View Docs
              </motion.button>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6 pt-2">
              {[
                { icon: 'ShieldCheck', label: 'SOC 2 Type II' },
                { icon: 'Layers', label: 'Multi-tenant' },
                { icon: 'Globe', label: 'Global Edge' },
              ].map((item, idx) => {
                const ItemIcon = Icons[item.icon] || Icons['HelpCircle'];
                return (
                  <div key={idx} className="flex items-center gap-1.5">
                    <ItemIcon size={13} style={{ color: '#16d5e6' }} />
                    <span data-imagine-id={`heroterminal-trust-${idx}`} className="text-xs text-white/40 font-mono tracking-wide">{item?.label}</span>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          <div className="w-full">
            <TerminalBlock />
          </div>
        </div>
      </div>
    </section>
  );
}
