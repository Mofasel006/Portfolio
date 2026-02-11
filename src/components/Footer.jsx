import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GithubLogo, LinkedinLogo, WhatsappLogo, Envelope } from 'phosphor-react';
import { staggerContainer, card3DIn } from '../utils/animations';

const contactCards = [
  {
    id: 'email',
    icon: Envelope,
    title: 'Email',
    subtitle: 'Contact me',
    link: 'mailto:mofasel.iit@gmail.com',
  },
  {
    id: 'whatsapp',
    icon: WhatsappLogo,
    title: 'WhatsApp',
    subtitle: '+880 1930713998',
    link: 'https://wa.me/8801930713998',
  },
  {
    id: 'linkedin',
    icon: LinkedinLogo,
    title: 'LinkedIn',
    subtitle: 'Connect with me',
    link: 'https://www.linkedin.com/in/md-mofasel-hossain-1b0977312/',
  },
  {
    id: 'github',
    icon: GithubLogo,
    title: 'GitHub',
    subtitle: 'Check out my code',
    link: 'https://github.com/Mofasel006',
  },
];

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <footer ref={ref} className="border-t border-white/10 pt-16 pb-8" style={{ perspective: 1200 }}>
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {contactCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.a
                key={card.id}
                href={card.link}
                target={card.id !== 'email' ? '_blank' : undefined}
                rel={card.id !== 'email' ? 'noopener noreferrer' : undefined}
                variants={card3DIn}
                className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm transition-colors hover:border-accent/30 hover:bg-white/10"
                style={{ transformStyle: 'preserve-3d' }}
                whileHover={{
                  y: -8,
                  rotateX: 5,
                  rotateY: 5,
                  scale: 1.03,
                  boxShadow: '0 24px 48px rgba(0,0,0,0.3), 0 0 0 1px rgba(216,236,248,0.2)',
                  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                }}
                transition={{ duration: 0.35 }}
              >
                <motion.div
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20"
                  style={{ transformStyle: 'preserve-3d' }}
                  whileHover={{ rotateY: 12, rotateX: 8, scale: 1.1, transition: { duration: 0.3 } }}
                >
                  <Icon size={28} weight="duotone" className="text-[#60a5fa]" />
                </motion.div>
                <h4 className="mb-1 text-lg font-bold text-white">{card.title}</h4>
                <p className="text-sm text-text-secondary">{card.subtitle}</p>
              </motion.a>
            );
          })}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-white/10 pt-6 text-center"
        >
          <p className="text-xs text-gray-500">© 2024. All rights reserved.</p>
          <p className="text-xs text-gray-500">
            Built with{' '}
            <motion.span
              className="text-accent/80"
              whileHover={{ scale: 1.05 }}
            >
              React
            </motion.span>
            {' • '}
            <motion.span
              className="text-accent/80"
              whileHover={{ scale: 1.05 }}
            >
              Tailwind
            </motion.span>
            {' • '}
            <motion.span
              className="text-accent/80"
              whileHover={{ scale: 1.05 }}
            >
              Framer Motion
            </motion.span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
