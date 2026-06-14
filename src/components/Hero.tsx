import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="absolute left-1/2 top-16 -translate-x-1/2 font-serif text-[16vw] leading-none text-transparent opacity-70 [-webkit-text-stroke:1px_rgba(181,101,29,0.12)] pointer-events-none">
        RAIHAN
      </div>
      <div className="absolute left-[-5rem] top-24 h-72 w-72 rounded-full border border-accent/20" />
      <div className="absolute left-16 bottom-24 h-24 w-24 rounded-full bg-[#B5C4B1]/35" />
      <div className="absolute right-[-4rem] bottom-20 h-64 w-64 rounded-full bg-[#E8D5B7]/55" />
      <div className="absolute right-20 top-28 h-28 w-28 rounded-full border border-charcoal/10" />
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
      <div className="absolute left-[18%] top-[28%] h-3 w-3 rotate-45 bg-accent/35" />
      <div className="absolute right-[22%] top-[64%] h-3 w-3 rotate-45 bg-charcoal/20" />
      {/* Dot grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #B5651D 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          opacity: 0.07,
        }}
      />

      {/* Left floating card - lower half */}
      <motion.div
        initial={{ opacity: 0, x: -30, rotate: -3 }}
        animate={{ opacity: 1, x: 0, rotate: -3 }}
        transition={{ duration: 0.7, delay: 1.0 }}
        className="absolute left-6 md:left-12 top-[53%] hidden sm:block"
      >
        <div className="relative overflow-hidden bg-cream/90 border border-accent/25 rounded-xl px-5 py-4 shadow-xl shadow-charcoal/10 backdrop-blur-sm">
          <div className="absolute right-[-1.5rem] top-[-1.5rem] h-14 w-14 rounded-full bg-accent/10" />
          <div className="absolute left-0 bottom-0 h-1 w-full bg-gradient-to-r from-accent/60 to-[#B5C4B1]/60" />
          <span className="font-serif text-2xl text-accent">5</span>
          <p className="text-charcoal/60 font-sans text-[10px] tracking-wider uppercase mt-0.5">Projects Completed</p>
        </div>
      </motion.div>

      {/* Right floating card - lower half */}
      <motion.div
        initial={{ opacity: 0, x: 30, rotate: 3 }}
        animate={{ opacity: 1, x: 0, rotate: 3 }}
        transition={{ duration: 0.7, delay: 1.2 }}
        className="absolute right-6 md:right-12 top-[53%] hidden sm:block"
      >
        <div className="relative overflow-hidden bg-cream/90 border border-accent/25 rounded-xl px-5 py-4 shadow-xl shadow-charcoal/10 backdrop-blur-sm">
          <div className="absolute right-[-1.5rem] top-[-1.5rem] h-14 w-14 rounded-full bg-[#B5C4B1]/35" />
          <div className="absolute left-0 bottom-0 h-1 w-full bg-gradient-to-r from-[#B5C4B1]/70 to-accent/55" />
          <span className="font-serif text-2xl text-accent">BNSP</span>
          <p className="text-charcoal/60 font-sans text-[10px] tracking-wider uppercase mt-0.5">Certified 2025</p>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-accent font-sans text-sm tracking-[0.3em] uppercase mb-6"
        >
          UI/UX Designer & Web Developer
        </motion.p>

        <h1 className="font-serif text-charcoal leading-[1.1]">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="block text-[clamp(2.5rem,8vw,5.5rem)]"
          >
            Crafting digital
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="block text-[clamp(2.5rem,8vw,5.5rem)]"
          >
            experiences that
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="block text-accent text-[clamp(2.5rem,8vw,5.5rem)]"
          >
            matter.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-8 text-charcoal/60 font-sans text-[clamp(0.875rem,2vw,1.125rem)] max-w-md mx-auto"
        >
          Based in Bandung, Indonesia — designing with intention and building with care.
        </motion.p>

        {/* Two CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          <button
            onClick={scrollToProjects}
            className="inline-flex items-center gap-2 bg-accent text-cream font-sans text-sm px-6 py-3 rounded-lg hover:bg-accent-dark transition-colors duration-200"
          >
            View My Work
            <ArrowRight size={16} />
          </button>
          <a
            href="/CV/CV%20ATS%20-%20Raihan%20-%20Data%20Quality.pdf"
            download="CV ATS - Raihan - Data Quality.pdf"
            className="inline-flex items-center gap-2 border border-charcoal/30 text-charcoal font-sans text-sm px-6 py-3 rounded-lg hover:border-charcoal hover:bg-charcoal/5 transition-colors duration-200"
          >
            <Download size={16} />
            Download CV
          </a>
        </motion.div>
      </div>
    </section>
  );
}
