import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import { fadeInUp } from '../utils/animations';

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="projects" ref={ref} className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          initial={fadeInUp.initial}
          animate={isInView ? fadeInUp.animate : fadeInUp.initial}
          transition={fadeInUp.transition}
          className="mb-4 text-center text-3xl font-bold text-white md:text-4xl"
        >
          Featured Projects
        </motion.h2>
        <motion.p
          initial={fadeInUp.initial}
          animate={isInView ? fadeInUp.animate : fadeInUp.initial}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="mx-auto mb-16 max-w-2xl text-center text-text-secondary"
        >
          A selection of my recent work that showcases my skills and passion for
          development.
        </motion.p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
