import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, GithubLogo, Envelope, WhatsappLogo, ArrowSquareOut } from 'phosphor-react';
import { experienceLinks } from '../data/socialLinks';
import { fadeInUp } from '../utils/animations';

const iconMap = {
  Briefcase,
  GithubLogo,
  Envelope,
  WhatsappLogo,
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="work" ref={ref} className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={fadeInUp.initial}
          animate={isInView ? fadeInUp.animate : fadeInUp.initial}
          transition={fadeInUp.transition}
          className="glass-card glass-card-hover space-y-0 rounded-2xl border border-white/10 p-6 md:p-8"
        >
          {experienceLinks.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b border-white/5 py-4 transition-all duration-300 last:border-0 hover:border-accent/20 hover:bg-white/5"
              >
                <div className="flex items-center gap-4">
                  {Icon && <Icon size={24} className="text-accent" weight="duotone" />}
                  <span className="font-medium text-white">{item.label}</span>
                </div>
                <ArrowSquareOut size={20} className="text-text-secondary transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
