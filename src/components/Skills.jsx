import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Code,
  Desktop,
  Infinity,
  DeviceMobile,
  Robot,
  FileCode,
} from 'phosphor-react';
import { programmingLanguages, skillsData } from '../data/skills';
import { staggerContainer, fadeInUp } from '../utils/animations';
import Badge from './ui/Badge';

const categoryIconMap = {
  Code,
  Desktop,
  Infinity,
  DeviceMobile,
  Robot,
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Programming Languages */}
        <motion.h2
          initial={fadeInUp.initial}
          animate={isInView ? fadeInUp.animate : fadeInUp.initial}
          transition={fadeInUp.transition}
          className="mb-10 text-center text-3xl font-bold text-white md:text-4xl"
        >
          Programming Languages
        </motion.h2>
        <motion.div
          initial={fadeInUp.initial}
          animate={isInView ? fadeInUp.animate : fadeInUp.initial}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="mb-16 flex flex-wrap items-center justify-center gap-8 md:gap-12"
        >
          {programmingLanguages.map((lang) => (
            <div
              key={lang.name}
              className="flex flex-col items-center gap-2"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-accent md:h-16 md:w-16">
                <FileCode size={28} weight="duotone" className="text-[#60a5fa]" />
              </div>
              <span className="text-sm font-medium text-text-secondary">
                {lang.name}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Skills categories */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillsData.map((item) => {
            const Icon = categoryIconMap[item.icon];
            return (
              <motion.div
                key={item.category}
                variants={fadeInUp}
                className="glass-card rounded-xl border border-white/10 p-6 transition-all duration-300 hover:border-accent/20"
              >
                {Icon && (
                  <Icon
                    size={28}
                    className="mb-4 text-[#60a5fa]"
                    weight="duotone"
                  />
                )}
                <h3 className="mb-4 text-lg font-bold text-white">
                  {item.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
