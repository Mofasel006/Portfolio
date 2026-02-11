import { motion } from 'framer-motion';

export default function Card({ children, className = '', ...props }) {
  return (
    <motion.div
      className={`glass-card glass-card-hover rounded-xl p-6 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
