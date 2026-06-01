import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const clusters = [
  {
    id: 'auth',
    label: 'Auth',
    title: 'Authentication',
    iconName: 'ShieldCheck',
    accentColor: 'teal',
    items: [
      { iconName: 'KeyRound', label: 'JWT Tokens', desc: 'Signed, short-lived tokens with automatic rotation and blacklisting.' },
      { iconName: 'Globe', label: 'OAuth 2.0', desc: 'First-class support for Google, GitHub, Discord, and custom providers.' },
      { iconName: 'Smartphone', label: 'Two-Factor Auth', desc: 'TOTP and SMS-based 2FA with recovery code generation.' },
      { iconName: 'Clock', label: 'Session Management', desc: 'Persistent sessions with device tracking and remote revocation.' },
    ],
  },
  {
    id: 'license',
    label: 'License',
    title: 'Licensing Engine',
    iconName: 'BadgeCheck',
    accentColor: 'coral',
    items: [
      { iconName: 'Monitor', label: 'HWID Lock', desc: 'Bind licenses to hardware fingerprints and enforce seat limits.' },
      { iconName: 'Tag', label: 'License Keys', desc: 'Generate, revoke, and batch-issue keys with expiration windows.' },
      { iconName: 'RefreshCw', label: 'Subscriptions', desc: 'Recurring billing hooks with grace periods and auto-suspend logic.' },
    ],
  },
  {
    id: 'devplatform',
    label: 'DevPlatform',
    title: 'Developer Platform',
    iconName: 'Terminal',
    accentColor: 'teal',
    items: [
      { iconName: 'Webhook', label: 'Webhooks', desc: 'Real-time event delivery with retry queues and signature verification.' },
      { iconName: 'BarChart2', label: 'Analytics', desc: 'Request logs, auth funnels, and anomaly detection dashboards.' },
      { iconName: 'KeySquare', label: 'API Keys', desc: 'Scoped, rotatable API keys with per-key rate limiting and audit trails.' },
    ],
  },
];

const tealClasses = {
  icon: 'text-[#16d5e6]',
  border: 'border-[#16d5e6]/20',
  glow: 'shadow-[0_0_28px_0_rgba(22,213,230,0.08)]',
  badge: 'bg-[#16d5e6]/10 text-[#16d5e6] border border-[#16d5e6]/20',
  itemIcon: 'text-[#16d5e6]',
  divider: 'from-transparent via-[#16d5e6]/20 to-transparent',
};

const coralClasses = {
  icon: 'text-[#ff7a59]',
  border: 'border-[#ff7a59]/20',
  glow: 'shadow-[0_0_28px_0_rgba(255,122,89,0.08)]',
  badge: 'bg-[#ff7a59]/10 text-[#ff7a59] border border-[#ff7a59]/20',
  itemIcon: 'text-[#ff7a59]',
  divider: 'from-transparent via-[#ff7a59]/20 to-transparent',
};

const accentMap = { teal: tealClasses, coral: coralClasses };

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

export default function FeaturesGrid() {
  return (
    <section className="relative w-full bg-[#0b0d14] py-24 md:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={undefined}
      >
        <div className="absolute top-0 left-1/4 w-[520px] h-[520px] bg-[#16d5e6]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#ff7a59]/5 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.08) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.08) 40px)' }}
        />
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-16 md:mb-20"
        >
          <span
            data-imagine-id="featuresgrid-eyebrow"
            className="inline-block font-mono text-xs tracking-[0.22em] uppercase text-[#16d5e6] mb-4 px-3 py-1 rounded-full border border-[#16d5e6]/25 bg-[#16d5e6]/8"
          >
            Core Capabilities
          </span>
          <h2
            data-imagine-id="featuresgrid-heading"
            className="font-sans text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight max-w-2xl"
          >
            Everything your auth
            <br />
            stack demands.
          </h2>
          <p
            data-imagine-id="featuresgrid-subheading"
            className="mt-4 font-mono text-sm text-white/45 max-w-lg leading-relaxed"
          >
            Three integrated pillars — authentication, licensing, and a developer platform — shipped as one coherent API.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {clusters?.map((cluster, clusterIdx) => {
            const accent = accentMap[cluster?.accentColor] || accentMap.teal;
            const ClusterIcon = Icons[cluster?.iconName] || Icons['HelpCircle'];

            return (
              <motion.div
                key={cluster?.id}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.22, ease: 'easeOut' } }}
                className={`relative rounded-[18px] bg-[#10131f] border ${accent.border} ${accent.glow} p-8 flex flex-col gap-6 overflow-hidden`}
              >
                <div aria-hidden="true" className={`absolute inset-0 rounded-[18px] bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none`} />

                <div className="flex items-center gap-3">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 ${accent.icon}`}>
                    <ClusterIcon size={20} strokeWidth={1.6} />
                  </div>
                  <div>
                    <span
                      data-imagine-id={`featuresgrid-cluster-${clusterIdx}-badge`}
                      className={`font-mono text-[10px] tracking-[0.18em] uppercase px-2 py-0.5 rounded-full ${accent.badge}`}
                    >
                      {cluster?.label}
                    </span>
                    <h3
                      data-imagine-id={`featuresgrid-cluster-${clusterIdx}-title`}
                      className="font-sans text-base font-semibold text-white mt-0.5 leading-tight"
                    >
                      {cluster?.title}
                    </h3>
                  </div>
                </div>

                <div className={`h-px w-full bg-gradient-to-r ${accent.divider}`} />

                <motion.ul
                  variants={containerVariants}
                  className="flex flex-col gap-5"
                >
                  {cluster?.items?.map((item, itemIdx) => {
                    const ItemIcon = Icons[item?.iconName] || Icons['HelpCircle'];
                    return (
                      <motion.li
                        key={item?.label}
                        variants={itemVariants}
                        className="flex items-start gap-3 group"
                      >
                        <div className={`mt-0.5 flex-shrink-0 ${accent.itemIcon} opacity-80 group-hover:opacity-100 transition-opacity duration-200`}>
                          <ItemIcon size={15} strokeWidth={1.8} />
                        </div>
                        <div>
                          <span
                            data-imagine-id={`featuresgrid-cluster-${clusterIdx}-item-${itemIdx}-label`}
                            className="block font-mono text-[13px] font-semibold text-white/90 leading-tight"
                          >
                            {item?.label}
                          </span>
                          <p
                            data-imagine-id={`featuresgrid-cluster-${clusterIdx}-item-${itemIdx}-desc`}
                            className="mt-1 font-mono text-[11.5px] text-white/38 leading-relaxed"
                          >
                            {item?.desc}
                          </p>
                        </div>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
