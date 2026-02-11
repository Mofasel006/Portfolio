import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { contactSocialLinks } from '../data/socialLinks';
import SocialLink from './SocialLink';
import ContactForm from './ContactForm';
import { fadeInUp } from '../utils/animations';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="contact" ref={ref} className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          initial={fadeInUp.initial}
          animate={isInView ? fadeInUp.animate : fadeInUp.initial}
          transition={fadeInUp.transition}
          className="mb-12 text-center text-3xl font-bold text-white"
        >
          Let&apos;s Connect
        </motion.h2>
        <div className="grid gap-12 md:grid-cols-2">
          <motion.div
            initial={fadeInUp.initial}
            animate={isInView ? fadeInUp.animate : fadeInUp.initial}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col gap-4"
          >
            {contactSocialLinks.map((link) => (
              <SocialLink key={link.id} {...link} />
            ))}
          </motion.div>
          <motion.div
            initial={fadeInUp.initial}
            animate={isInView ? fadeInUp.animate : fadeInUp.initial}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
