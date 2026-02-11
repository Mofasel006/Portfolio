import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowSquareOut, Code } from 'phosphor-react';
import Badge from './ui/Badge';
import { card3DIn } from '../utils/animations';

function BinaryPlaceholder() {
  const binary = '01001000 01100101 01101100 01101100 01101111 00100000 01010111 01101111 01110010 01101100 01100100';
  const lines = binary.match(/.{1,24}/g) || [binary];
  return (
    <div className="flex h-full min-h-[200px] flex-col justify-center bg-[#0a0a0f] p-4 font-mono text-[10px] leading-relaxed text-white/30">
      {lines.map((line, i) => (
        <div key={i}>{line}</div>
      ))}
      <div className="mt-4 flex items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-white/10">
          <Code size={32} weight="duotone" className="text-white/50" />
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      ref={ref}
      variants={card3DIn}
      initial="initial"
      animate={isInView ? 'animate' : 'initial'}
      style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
      className="glass-card flex flex-col overflow-hidden rounded-xl border border-white/10"
      whileHover={{
        y: -6,
        rotateX: 4,
        rotateY: -4,
        scale: 1.02,
        boxShadow: '0 20px 40px rgba(0,0,0,0.25), 0 0 0 1px rgba(216,236,248,0.15)',
        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      {/* Image / placeholder area */}
      <a href={project.link} className="block overflow-hidden">
        <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0f]">
          <BinaryPlaceholder />
          {!imgError && (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              onError={() => setImgError(true)}
            />
          )}
        </div>
      </a>
      {/* If image loads, we need a fallback when it doesn't - use a wrapper that shows BinaryPlaceholder when image errors */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-3 text-xl font-bold text-white">{project.title}</h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>
        <div className="mb-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:opacity-90"
        >
          <ArrowSquareOut size={18} weight="bold" />
          View Details
        </a>
      </div>
    </motion.article>
  );
}
