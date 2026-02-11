import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Rocket } from 'phosphor-react';

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="relative py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-4 text-sm font-medium uppercase tracking-widest text-accent"
        >
          Ready to Start?
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6 text-4xl font-extrabold text-white md:text-5xl lg:text-6xl"
        >
          Let&apos;s Work Together
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-xl leading-relaxed text-text-secondary"
        >
          I&apos;m always interested in new opportunities and exciting projects.
          Let&apos;s discuss how we can bring your ideas to life.
        </motion.p>
        <motion.a
          href="https://wa.me/8801930713998"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="inline-flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/10 px-12 py-5 text-lg font-semibold text-accent transition-all duration-300 hover:scale-105 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/20"
        >
          <Rocket size={24} weight="bold" />
          Start a Project
        </motion.a>
      </div>
    </section>
  );
}
