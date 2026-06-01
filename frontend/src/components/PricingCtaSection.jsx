import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const ArrowRight = Icons['ArrowRight'] || Icons['HelpCircle'];
const Users = Icons['Users'] || Icons['HelpCircle'];

export default function PricingCtaSection({ onGetStarted, onContactSales }) {
  const [hoverGet, setHoverGet] = useState(false);
  const [hoverContact, setHoverContact] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
        staggerChildren: 0.15,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const shimmerVariants = {
    hidden: { x: '-100%', opacity: 0 },
    visible: {
      x: '200%',
      opacity: [0, 0.6, 0],
      transition: {
        delay: 0.9,
        duration: 1.1,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <section
      ref={ref}
      className="relative w-full py-20 md:py-28 px-4 flex items-center justify-center overflow-hidden bg-[#0b0d14]"
      aria-label="Pricing CTA"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[340px] rounded-full bg-[#16d5e6] opacity-[0.07] blur-[90px]" />
        <div className="absolute left-1/2 top-2/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[180px] rounded-full bg-[#ff7a59] opacity-[0.05] blur-[70px]" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="relative z-10 w-full max-w-2xl mx-auto"
      >
        <div className="relative rounded-[18px] overflow-hidden bg-gradient-to-br from-[#0f1220] via-[#0d1825] to-[#0b1a1f] border border-[#16d5e6]/20 shadow-[0_8px_40px_0_rgba(22,213,230,0.13),0_2px_8px_0_rgba(0,0,0,0.7),0_0_0_1px_rgba(22,213,230,0.07)] p-10 md:p-14 flex flex-col items-center text-center gap-8">

          <motion.div
            variants={shimmerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-[#16d5e6]/20 to-transparent skew-x-[-20deg]" />
          </motion.div>

          <motion.div variants={childVariants} className="flex flex-col items-center gap-3">
            <span
              data-imagine-id="pricingctasection-eyebrow"
              className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-[#16d5e6] bg-[#16d5e6]/10 border border-[#16d5e6]/20 rounded-full px-4 py-1.5"
            >
              No credit card required
            </span>
            <h2
              data-imagine-id="pricingctasection-headline"
              className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-white font-sans"
              style={{}}
            >
              Start Free —{' '}
              <span className="text-[#16d5e6]">Upgrade Anytime</span>
            </h2>
          </motion.div>

          <motion.p
            variants={childVariants}
            data-imagine-id="pricingctasection-subtext"
            className="text-base md:text-lg text-white/55 max-w-md leading-relaxed font-sans"
          >
            Generous free tier. Pay only when you scale. Every plan includes SSO, webhooks, and developer-first APIs — production-ready from day one.
          </motion.p>

          <motion.div
            variants={childVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
          >
            <motion.button
              onMouseEnter={() => setHoverGet(true)}
              onMouseLeave={() => setHoverGet(false)}
              onClick={() => onGetStarted?.()}
              animate={hoverGet
                ? { boxShadow: '0 0 28px 6px rgba(22,213,230,0.38), 0 2px 8px 0 rgba(0,0,0,0.5)' }
                : { boxShadow: '0 0 0px 0px rgba(22,213,230,0)' }
              }
              transition={{ duration: 0.25, ease: 'easeOut' }}
              data-imagine-id="pricingctasection-cta-primary"
              className="flex items-center gap-2 bg-[#16d5e6] hover:bg-[#0ec4d4] text-[#0b0d14] font-bold text-base px-8 py-4 rounded-[999px] transition-colors duration-200 cursor-pointer whitespace-nowrap w-full sm:w-auto justify-center"
              aria-label="Get started free"
            >
              Get Started Free
              <ArrowRight size={18} strokeWidth={2.5} />
            </motion.button>

            <motion.button
              onMouseEnter={() => setHoverContact(true)}
              onMouseLeave={() => setHoverContact(false)}
              onClick={() => onContactSales?.()}
              animate={hoverContact
                ? { boxShadow: '0 0 22px 4px rgba(255,122,89,0.28)' }
                : { boxShadow: '0 0 0px 0px rgba(255,122,89,0)' }
              }
              transition={{ duration: 0.25, ease: 'easeOut' }}
              data-imagine-id="pricingctasection-cta-secondary"
              className="flex items-center gap-2 bg-transparent border border-[#ff7a59] text-[#ff7a59] hover:bg-[#ff7a59]/10 font-semibold text-base px-8 py-4 rounded-[999px] transition-colors duration-200 cursor-pointer whitespace-nowrap w-full sm:w-auto justify-center"
              aria-label="Contact sales"
            >
              <Users size={17} strokeWidth={2} />
              Contact Sales
            </motion.button>
          </motion.div>

          <motion.p
            variants={childVariants}
            data-imagine-id="pricingctasection-footnote"
            className="text-xs text-white/30 font-sans tracking-wide"
          >
            Free plan: up to 10,000 MAU &nbsp;·&nbsp; No expiry &nbsp;·&nbsp; Cancel or upgrade anytime
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
