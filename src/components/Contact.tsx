import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, Copy, Check } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32 px-6 bg-charcoal text-cream">
      <div className="absolute left-1/2 top-16 -translate-x-1/2 font-serif text-[14vw] leading-none text-transparent opacity-60 [-webkit-text-stroke:1px_rgba(245,242,237,0.12)] pointer-events-none">
        HELLO
      </div>
      <div className="absolute left-[-5rem] bottom-[-4rem] h-72 w-72 rounded-full border border-accent/25" />
      <div className="absolute left-16 bottom-20 h-28 w-28 rounded-full bg-accent/15" />
      <div className="absolute right-[-4rem] top-20 h-64 w-64 rounded-full bg-[#B5C4B1]/10" />
      <div className="absolute right-20 bottom-24 h-20 w-20 rotate-45 border border-cream/10" />
      <div className="absolute inset-x-0 top-[48%] h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent" />
      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase font-sans mb-3">Contact</p>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3rem)] text-cream mb-6">
            Let's work together
          </h2>
          <p className="text-cream/50 font-sans text-sm max-w-md mb-16">
            Have a project in mind or just want to say hello? Feel free to reach out.
          </p>
        </motion.div>

        <div className="relative max-w-2xl rounded-xl border border-cream/10 bg-cream/[0.04] p-4 shadow-2xl shadow-black/20 backdrop-blur-sm md:p-5">
          <div className="absolute inset-x-5 top-1/2 h-20 -translate-y-1/2 rounded-lg bg-gradient-to-r from-accent/15 via-transparent to-[#B5C4B1]/10" />
          <div className="grid sm:grid-cols-2 gap-5 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative flex items-center gap-4 group rounded-lg border border-cream/10 bg-cream/[0.06] p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:bg-cream/[0.09]"
          >
            <div className="absolute right-[-1rem] top-[-1rem] h-14 w-14 rounded-full bg-accent/10" />
            <div className="w-12 h-12 rounded-lg bg-cream/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-300 relative">
              <Mail size={20} className="text-accent" />
            </div>
            <div className="min-w-0 relative">
              <p className="text-cream/40 font-sans text-xs uppercase tracking-wider">Email</p>
              <p className="text-cream font-sans text-sm truncate">raihansidiq19@gmail.com</p>
            </div>
            <button
              onClick={() => copyToClipboard('raihansidiq19@gmail.com', 'email')}
              className="ml-auto p-2 text-cream/30 hover:text-accent transition-colors flex-shrink-0"
              aria-label="Copy email"
            >
              {copied === 'email' ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="relative flex items-center gap-4 group rounded-lg border border-cream/10 bg-cream/[0.06] p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:bg-cream/[0.09]"
          >
            <div className="absolute right-[-1rem] top-[-1rem] h-14 w-14 rounded-full bg-[#B5C4B1]/10" />
            <div className="w-12 h-12 rounded-lg bg-cream/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-300 relative">
              <Phone size={20} className="text-accent" />
            </div>
            <div className="min-w-0 relative">
              <p className="text-cream/40 font-sans text-xs uppercase tracking-wider">Phone</p>
              <p className="text-cream font-sans text-sm truncate">+62 851 5759 7971</p>
            </div>
            <button
              onClick={() => copyToClipboard('+6285157597971', 'phone')}
              className="ml-auto p-2 text-cream/30 hover:text-accent transition-colors flex-shrink-0"
              aria-label="Copy phone"
            >
              {copied === 'phone' ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-24 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-cream/30 font-sans text-xs">
            &copy; {new Date().getFullYear()} Raihan. All rights reserved.
          </p>
          <p className="text-cream/30 font-sans text-xs">
            Bandung, Indonesia
          </p>
        </motion.div>
      </div>
    </section>
  );
}
