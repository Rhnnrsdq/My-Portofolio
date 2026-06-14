import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const skills = [
  { name: 'UI/UX Design', icon: '✦' },
  { name: 'Blender / 3D', icon: '◆' },
  { name: 'Web Development', icon: '◐' },
  { name: 'Mobile Development', icon: '◉' },
  { name: 'Data Science', icon: '◈' },
  { name: 'Database', icon: '◧' },
  { name: 'System Analysis', icon: '⊏' },
  { name: 'Generative AI', icon: '✧' },
];

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32 px-6">
      <div className="absolute right-[-5rem] top-16 h-64 w-64 rounded-full border border-accent/20" />
      <div className="absolute right-12 top-36 h-28 w-28 rounded-full bg-[#E8D5B7]/70" />
      <div className="absolute bottom-16 left-[-4rem] h-44 w-44 rounded-full bg-[#B5C4B1]/35" />
      <div className="absolute left-1/2 top-1/2 h-px w-[88%] -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute left-10 top-24 font-serif text-[12vw] leading-none text-transparent opacity-70 [-webkit-text-stroke:1px_rgba(181,101,29,0.14)] pointer-events-none">
        ABOUT
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <FadeUp>
          <p className="text-accent text-sm tracking-[0.3em] uppercase font-sans mb-3">About</p>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3rem)] text-charcoal mb-16">
            A little about me
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          {/* Bio */}
          <FadeUp delay={0.1}>
            <div className="relative space-y-5 rounded-xl border border-accent/15 bg-cream/75 p-6 text-charcoal/75 shadow-lg shadow-charcoal/5 backdrop-blur-sm leading-relaxed text-[clamp(0.9rem,1.5vw,1.05rem)] text-justify md:p-8">
              <span className="absolute -left-3 top-8 h-6 w-6 rotate-45 bg-accent/20" />
              <p>
                I'm Raihan — a UI/UX designer and web developer based in Bandung, Indonesia.
                I believe great design isn't just about aesthetics; it's about solving real problems
                and creating experiences that resonate with people.
              </p>
              <p>
                With a background in informatics engineering and hands-on experience across
                corporate and creative agencies, I bring a thoughtful, user-centered approach
                to every project I take on.
              </p>
              <p>
                When I'm not designing or coding, I'm exploring new tools in 3D visualization
                and generative AI — always looking for ways to push creative boundaries.
              </p>
            </div>
          </FadeUp>

          {/* Skills Grid */}
          <FadeUp delay={0.2}>
            <div className="relative grid grid-cols-2 gap-4 rounded-xl border border-charcoal/10 bg-cream/70 p-4 shadow-xl shadow-charcoal/5 backdrop-blur-sm">
              <div className="absolute inset-x-4 top-1/2 h-20 -translate-y-1/2 rounded-full bg-gradient-to-r from-accent/10 via-transparent to-[#B5C4B1]/30" />
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="group relative border border-charcoal/10 bg-cream/80 rounded-lg p-4 shadow-sm shadow-charcoal/5 hover:-translate-y-1 hover:border-accent/50 hover:bg-white/70 hover:shadow-lg hover:shadow-charcoal/10 transition-all duration-300"
                >
                  <span className="text-accent text-lg mb-2 block">{skill.icon}</span>
                  <span className="text-charcoal font-sans text-sm font-medium">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
