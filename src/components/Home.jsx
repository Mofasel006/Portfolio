import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const nameWords = ['MD', 'Mofasel', 'Hossain'];

export default function Home() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [visibleWordIndex, setVisibleWordIndex] = useState(-1);
  const [showFullName, setShowFullName] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    const timers = [
      setTimeout(() => setVisibleWordIndex(0), 400),
      setTimeout(() => setVisibleWordIndex(1), 900),
      setTimeout(() => setVisibleWordIndex(2), 1400),
      setTimeout(() => setShowFullName(true), 2000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24"
    >
      <div className="relative z-0 flex flex-col items-center text-center">
        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mb-4 text-2xl font-bold text-white md:text-3xl"
        >
          Hello, I&apos;m
        </motion.p>

        {/* Terminal-style name - word by word then full (3D) */}
        <motion.div
          style={{ perspective: 1000 }}
          className="mb-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, rotateX: 15, rotateY: -5 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0, rotateY: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotateX: 2, rotateY: 2, scale: 1.02, transition: { duration: 0.3 } }}
            className="flex min-h-[3rem] items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm md:min-h-[3.5rem] md:px-5 md:py-2.5"
          >
          <span className="flex shrink-0 gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
          </span>
          <span className="font-mono text-lg text-accent md:text-xl">
            ${' '}
            <span className="inline-flex flex-wrap justify-center text-[#60a5fa]">
              <AnimatePresence mode="wait">
                {!showFullName ? (
                  <>
                    {nameWords.map(
                      (word, i) =>
                        visibleWordIndex >= i && (
                          <motion.span
                            key={word}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35 }}
                            className="inline-block"
                          >
                            {word}
                            {i < nameWords.length - 1 ? '\u00A0' : ''}
                          </motion.span>
                        )
                    )}
                  </>
                ) : (
                  <motion.span
                    key="full"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    MD Mofasel Hossain
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </span>
          </motion.div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-lg text-white/90 md:text-xl"
        >
          Software Engineer & Full-Stack Developer
        </motion.p>
      </div>
    </section>
  );
}
