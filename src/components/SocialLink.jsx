import { motion } from 'framer-motion';
import { Envelope, GithubLogo, LinkedinLogo, WhatsappLogo } from 'phosphor-react';

const iconMap = {
  Envelope,
  GithubLogo,
  LinkedinLogo,
  WhatsappLogo,
};

export default function SocialLink({ icon, label, value, link }) {
  const Icon = iconMap[icon];
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card glass-card-hover flex items-center gap-4 rounded-xl border border-white/10 p-4 transition-all duration-300"
      whileHover={{ y: -4 }}
    >
      {Icon && <Icon size={40} className="shrink-0 text-accent" weight="duotone" />}
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
          {label}
        </p>
        <p className="font-medium text-white">{value}</p>
      </div>
    </motion.a>
  );
}
