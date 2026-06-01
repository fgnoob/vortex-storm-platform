import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const MenuIcon = Icons['Menu'] || Icons['HelpCircle'];
const XIcon = Icons['X'] || Icons['HelpCircle'];

const NAV_LINKS = [
  { label: 'Docs', key: 'docs' },
  { label: 'Pricing', key: 'pricing' },
];

export default function Header({ onDocsClick, onPricingClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const actionMap = {
    docs: onDocsClick,
    pricing: onPricingClick,
  };

  const handleNav = (key) => {
    actionMap[key]?.();
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: 'easeOut' }}
      className={[
        'fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300',
        scrolled
          ? 'border-white/10 bg-[#0b0d14]/97 backdrop-blur-2xl shadow-[0_6px_40px_rgba(0,0,0,0.6)]'
          : 'border-white/[0.04] bg-[#0b0d14]/80 backdrop-blur-lg',
      ].join(' ')}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between">

        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.025 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          aria-label="Scroll to top"
          className="flex items-center gap-3 cursor-pointer select-none group focus:outline-none"
        >
          <div className="w-[30px] h-[30px] rounded-[7px] flex items-center justify-center bg-[#16d5e6] shadow-[0_0_14px_rgba(22,213,230,0.4)] group-hover:shadow-[0_0_24px_rgba(22,213,230,0.7)] transition-shadow duration-300">
            <span
              data-imagine-id="header-logo-mark"
              className="text-[#0b0d14] font-black text-[13px] font-mono leading-none tracking-tight"
            >
              H
            </span>
          </div>
          <span
            data-imagine-id="header-logo-text"
            className="text-[17px] font-bold tracking-tight font-sans text-white"
          >
            Hydra<span className="text-[#16d5e6]">Auth</span>
          </span>
        </motion.button>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map(({ label, key }, idx) => (
            <motion.button
              key={key}
              onClick={() => handleNav(key)}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.1 + idx * 0.07, ease: 'easeOut' }}
              whileHover={{ y: -1 }}
              data-imagine-id={`header-nav-${key}`}
              className="relative text-white/55 hover:text-[#16d5e6] text-sm font-medium font-mono tracking-wide transition-colors duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16d5e6]/60 rounded-sm"
            >
              {label}
              <span className="absolute -bottom-0.5 left-0 w-0 group-hover:w-full h-[1.5px] bg-[#16d5e6] rounded-full transition-all duration-300" />
            </motion.button>
          ))}

          <motion.button
            onClick={onDocsClick}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.32, delay: 0.26, ease: 'easeOut' }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 24px rgba(22,213,230,0.52)' }}
            whileTap={{ scale: 0.96 }}
            data-imagine-id="header-cta"
            className="px-5 py-[9px] rounded-full text-[13px] font-semibold text-[#0b0d14] bg-[#16d5e6] font-sans tracking-wide transition-shadow duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16d5e6]/60"
          >
            Get Started
          </motion.button>
        </nav>

        <button
          className="md:hidden text-white/55 hover:text-[#16d5e6] transition-colors duration-200 p-1.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16d5e6]/60"
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span
                key="x"
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className="flex"
              >
                <XIcon size={20} strokeWidth={2} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ opacity: 0, rotate: 45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -45 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className="flex"
              >
                <MenuIcon size={20} strokeWidth={2} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-t border-white/[0.06] bg-[#0b0d14]/98 backdrop-blur-2xl"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {NAV_LINKS.map(({ label, key }, idx) => (
                <motion.button
                  key={key}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.055, ease: 'easeOut' }}
                  onClick={() => handleNav(key)}
                  data-imagine-id={`header-mobile-nav-${key}`}
                  className="text-white/55 hover:text-[#16d5e6] text-sm font-mono text-left transition-colors duration-200 focus:outline-none"
                >
                  {label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: 0.13, ease: 'easeOut' }}
                onClick={() => { onDocsClick?.(); setMenuOpen(false); }}
                data-imagine-id="header-mobile-cta"
                className="px-5 py-2.5 rounded-full text-[13px] font-semibold text-[#0b0d14] bg-[#16d5e6] w-fit font-sans mt-1 focus:outline-none"
              >
                Get Started
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
