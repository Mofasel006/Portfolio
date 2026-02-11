import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap } from 'phosphor-react';
import { staggerContainer, fadeInUp } from '../utils/animations';

const aboutSkills = ['HTML', 'CSS', 'JavaScript', 'MERN', 'Spline'];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="about" ref={ref} className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <motion.div
            style={{ perspective: 1200 }}
            initial={{ opacity: 0, x: -40, rotateY: -15 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <motion.img
              src="/images/profile.png"
              alt="MD Mofasel Hossain"
              onError={(e) => {
                e.target.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mofasel';
              }}
              className="h-[250px] w-[250px] rounded-full border-[3px] border-accent/30 object-cover shadow-xl shadow-accent/10 md:h-[300px] md:w-[300px]"
              style={{ transformStyle: 'preserve-3d' }}
              whileHover={{
                scale: 1.05,
                rotateX: 5,
                rotateY: 5,
                rotateZ: 2,
                boxShadow: '0 25px 50px rgba(216, 236, 248, 0.25)',
                transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
              }}
            />
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={isInView ? 'animate' : 'initial'}
            className="space-y-6"
          >
            <motion.p
              variants={fadeInUp}
              className="text-lg leading-relaxed text-text-secondary"
            >
              Passionate full-stack developer specializing in creating immersive
              web experiences. With expertise in modern web technologies and a
              keen eye for design, I transform ideas into elegant, functional
              solutions.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="glass-card glass-card-hover flex items-start gap-4 rounded-xl border border-white/10 p-5"
            >
              <GraduationCap size={32} className="shrink-0 text-accent" weight="duotone" />
              <div>
                <p className="font-semibold text-white">
                  Noakhali Science and Technology University
                </p>
                <p className="text-text-secondary">Software Engineering</p>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-2">
              {aboutSkills.map((skill, i) => (
                <motion.span
                  key={skill}
                  variants={fadeInUp}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:text-accent"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
