import { motion } from 'framer-motion';

export default function Button({ children, className = '', icon: Icon, iconPosition = 'right', ...props }) {
  return (
    <motion.button
      type="button"
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={20} weight="bold" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={20} weight="bold" />}
    </motion.button>
  );
}
