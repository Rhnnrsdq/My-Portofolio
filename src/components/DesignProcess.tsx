import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, PenTool, Monitor, Send } from 'lucide-react';

const steps = [
  { icon: Search, title: 'Research', desc: 'Understanding users, problems, and context through data and empathy.' },
  { icon: PenTool, title: 'Wireframe', desc: 'Structuring ideas into low-fidelity layouts and user flows.' },
  { icon: Monitor, title: 'Prototype', desc: 'Building interactive, high-fidelity designs that feel real.' },
  { icon: Send, title: 'Deliver', desc: 'Handing off polished, developer-ready specifications.' },
];

export default function DesignProcess() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="process" className="relative overflow-hidden py-24 md:py-32 px-6 bg-cream">
      <div className="absolute inset-x-0 top-[45%] h-48 -translate-y-1/2 bg-gradient-to-r from-transparent via-accent/10 to-transparent" />
      <div className="absolute left-12 top-20 h-24 w-24 rounded-full bg-[#B5C4B1]/45" />
      <div className="absolute right-20 bottom-16 h-32 w-32 rounded-full border border-accent/25" />
      <div className="absolute left-1/2 top-16 -translate-x-1/2 font-serif text-[12vw] leading-none text-transparent opacity-70 [-webkit-text-stroke:1px_rgba(181,101,29,0.13)] pointer-events-none">
        PROCESS
      </div>
      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase font-sans mb-3">Process</p>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3rem)] text-charcoal mb-16">
            How I work
          </h2>
        </motion.div>

        <div className="relative rounded-xl border border-accent/15 bg-cream/75 p-5 shadow-xl shadow-charcoal/5 backdrop-blur-sm">
          <div className="absolute left-8 right-8 top-[5.3rem] hidden h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent md:block" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="relative text-center group rounded-lg border border-charcoal/10 bg-cream/80 p-5 shadow-sm shadow-charcoal/5 transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:bg-white/70 hover:shadow-lg hover:shadow-charcoal/10"
            >
              <span className="absolute left-1/2 top-[-0.35rem] hidden h-3 w-3 -translate-x-1/2 rotate-45 bg-accent/35 md:block" />
              <div className="mx-auto w-16 h-16 rounded-full border border-charcoal/15 flex items-center justify-center mb-5 group-hover:border-accent group-hover:bg-accent/5 transition-all duration-300">
                <step.icon size={24} className="text-charcoal/60 group-hover:text-accent transition-colors duration-300" />
              </div>
              <span className="text-accent font-sans text-xs tracking-wider">0{i + 1}</span>
              <h3 className="font-serif text-[clamp(1rem,1.5vw,1.25rem)] text-charcoal mt-2 mb-3">
                {step.title}
              </h3>
              <p className="text-charcoal/50 font-sans text-sm leading-relaxed max-w-[220px] mx-auto">
                {step.desc}
              </p>
              {i < steps.length - 1 && (
                <div className="hidden md:block mt-8 text-charcoal/20">
                  <span className="text-lg">→</span>
                </div>
              )}
            </motion.div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
