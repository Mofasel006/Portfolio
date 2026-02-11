import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { User, Envelope, ChatCircleDots, PencilSimple, PaperPlaneTilt, CircleNotch, Check } from 'phosphor-react';
import emailjs from '@emailjs/browser';
import { staggerContainer, fadeInUp } from '../utils/animations';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_h1t7iyq';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_q7niiyo';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'As-MXRHPXJ4obO9hV';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccess(false);
    setError(null);
    try {
      const templateParams = {
        from_name: data.name,
        name: data.name,
        from_email: data.email,
        email: data.email,
        reply_to: data.email,
        subject: data.subject || 'Portfolio contact',
        message: data.message,
      };
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      setSuccess(true);
      reset();
    } catch (err) {
      console.error('Email send failed:', err);
      setError('Failed to send. Please try again or email directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      onSubmit={handleSubmit(onSubmit)}
      className="glass-card space-y-4 rounded-2xl border border-white/10 p-6"
    >
      <motion.div variants={fadeInUp}>
        <div className="relative">
          <User
            size={22}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
            weight="duotone"
          />
          <input
            {...register('name', { required: true, minLength: 2 })}
            placeholder="Your Name"
            className="w-full rounded-xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-white placeholder-gray-500 transition-all focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>
        {errors.name && (
          <p className="mt-1 text-sm text-red-400">Name must be at least 2 characters</p>
        )}
      </motion.div>
      <motion.div variants={fadeInUp}>
        <div className="relative">
          <Envelope
            size={22}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
            weight="duotone"
          />
          <input
            {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
            type="email"
            placeholder="your.email@example.com"
            className="w-full rounded-xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-white placeholder-gray-500 transition-all focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>
        {errors.email && (
          <p className="mt-1 text-sm text-red-400">Valid email required</p>
        )}
      </motion.div>
      <motion.div variants={fadeInUp}>
        <div className="relative">
          <ChatCircleDots
            size={22}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
            weight="duotone"
          />
          <input
            {...register('subject')}
            placeholder="Project Discussion"
            className="w-full rounded-xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-white placeholder-gray-500 transition-all focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>
      </motion.div>
      <motion.div variants={fadeInUp}>
        <div className="relative">
          <PencilSimple
            size={22}
            className="absolute left-4 top-5 text-text-secondary"
            weight="duotone"
          />
          <textarea
            {...register('message', { required: true, minLength: 10, maxLength: 500 })}
            placeholder="Tell me about your project..."
            rows={5}
            className="w-full resize-none rounded-xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-white placeholder-gray-500 transition-all focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>
        {errors.message && (
          <p className="mt-1 text-sm text-red-400">Message must be at least 10 characters</p>
        )}
      </motion.div>
      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}
      <motion.button
        type="submit"
        variants={fadeInUp}
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-accent/30 bg-accent/10 py-4 font-semibold text-accent transition-all hover:border-accent/50 hover:bg-accent/20 disabled:opacity-70"
      >
        {loading ? (
          <CircleNotch size={24} weight="bold" className="animate-spin" />
        ) : success ? (
          <>
            <Check size={24} weight="bold" /> Sent!
          </>
        ) : (
          <>
            Send Message
            <PaperPlaneTilt size={22} weight="bold" />
          </>
        )}
      </motion.button>
    </motion.form>
  );
}
