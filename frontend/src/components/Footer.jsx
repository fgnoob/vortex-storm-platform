import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Docs', href: 'https://docs.hydraauth.dev' },
  { label: 'API', href: 'https://api.hydraauth.dev' },
  { label: 'GitHub', href: 'https://github.com/hydraauth' },
  { label: 'Twitter', href: 'https://twitter.com/hydraauth' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const GithubIcon = Icons['Github'] || Icons['HelpCircle'];
  const TwitterIcon = Icons['Twitter'] || Icons['HelpCircle'];

  const iconMap = {
    GitHub: GithubIcon,
    Twitter: TwitterIcon,
  };

  return (
    <footer className="relative w-full border-t border-[#16d5e6]/10 bg-[#0b0d14]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{}}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-96 h-24 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(ellipse, #16d5e6 0%, transparent 70%)' }}
      />

      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-5">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2">
            <span
              data-imagine-id="footer-brand"
              className="text-sm font-bold tracking-tight text-white/80 font-mono"
            >
              Hydra
              <span className="text-[#16d5e6]">Auth</span>
            </span>
            <span className="text-white/20 text-xs font-mono">|</span>
            <span
              data-imagine-id="footer-copyright"
              className="text-white/30 text-xs font-mono"
            >
              © {year} Hydra Auth
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map(({ label, href }, idx) => {
              const IconComp = iconMap[label] || null;
              return (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-imagine-id={`footer-link-${idx}`}
                  whileHover={{ color: idx % 2 === 0 ? '#16d5e6' : '#ff7a59' }}
                  className="flex items-center gap-1.5 text-white/40 text-xs font-mono transition-colors duration-150"
                >
                  {IconComp && <IconComp size={12} strokeWidth={1.8} />}
                  {label}
                </motion.a>
              );
            })}
          </nav>

          <p
            data-imagine-id="footer-tagline"
            className="text-white/20 text-xs font-mono hidden md:block"
          >
            Built for scale
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
