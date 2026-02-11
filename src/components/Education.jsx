import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap } from 'phosphor-react';
import { fadeInUp } from '../utils/animations';

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="education" ref={ref} className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          initial={fadeInUp.initial}
          animate={isInView ? fadeInUp.animate : fadeInUp.initial}
          transition={fadeInUp.transition}
          className="mb-12 text-center text-3xl font-bold text-white md:text-4xl"
        >
          Education
        </motion.h2>
        <motion.div
          initial={fadeInUp.initial}
          animate={isInView ? fadeInUp.animate : fadeInUp.initial}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="glass-card glass-card-hover mx-auto max-w-xl rounded-2xl border border-white/10 p-8"
        >
          <div className="flex items-start gap-6">
            <GraduationCap size={48} className="shrink-0 text-accent" weight="duotone" />
            <div>
              <h3 className="text-xl font-semibold text-white">
                Noakhali Science and Technology University
              </h3>
              <p className="mt-1 text-text-secondary">Software Engineering</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
