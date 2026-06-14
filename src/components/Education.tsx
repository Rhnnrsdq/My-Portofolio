import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award } from 'lucide-react';

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const certs = [
    'BNSP Competency Certification – Generative AI Tools for Content & Business Applications\nLSP BBPVP Bandung\nValid: 2025–2028',
    'Project-Based Learning – Smart Creative IT Skills Training BBPVP Bandung, 2025',
    'Microsoft Certified Educator 2022',
  ];

  return (
    <section id="education" className="relative overflow-hidden py-24 md:py-32 px-6">
      <div className="absolute inset-0 bg-[#F7F1E8]" />
      <div className="absolute left-[-5rem] bottom-10 h-64 w-64 rounded-full bg-[#E8D5B7]/65" />
      <div className="absolute right-[-4rem] top-20 h-52 w-52 rounded-full border border-accent/25" />
      <div className="absolute left-1/2 top-[45%] h-px w-[90%] -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
      <div className="absolute right-8 top-20 font-serif text-[11vw] leading-none text-transparent opacity-70 [-webkit-text-stroke:1px_rgba(181,101,29,0.14)] pointer-events-none">
        STUDY
      </div>
      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase font-sans mb-3">Education</p>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3rem)] text-charcoal mb-16">
            Academic background
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Education entries */}
          <div className="relative space-y-6 rounded-xl border border-accent/15 bg-cream/75 p-5 shadow-xl shadow-charcoal/5 backdrop-blur-sm md:p-6">
            <div className="absolute bottom-5 right-5 h-20 w-20 rounded-full bg-[#B5C4B1]/35" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative flex gap-4 rounded-lg border border-charcoal/10 bg-cream/85 p-5 shadow-sm shadow-charcoal/5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-lg hover:shadow-charcoal/10"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap size={22} className="text-accent" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-charcoal">
                  S1 Teknik Informatika
                </h3>
                <p className="text-charcoal/60 font-sans text-sm mt-1">
                  UIN Sunan Gunung Djati Bandung
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-charcoal/40 font-sans text-xs">2020 – 2025</span>
                  <span className="bg-accent/10 text-accent text-xs font-sans font-medium px-2 py-0.5 rounded">
                    GPA 3.6
                  </span>
                </div>
                <div className="mt-4 border-l-2 border-accent/30 pl-4">
                  <p className="text-charcoal/40 font-sans text-xs uppercase tracking-wider">Article</p>
                  <a
                    href="https://doi.org/10.32627/internal.v8i1.1380"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block text-charcoal/70 font-sans text-sm leading-relaxed hover:text-accent transition-colors"
                  >
                    Deteksi Pneumonia pada Citra Akhir X – Ray Dada Menggunakan Convolutional Neural Networks Berdasarkan Fitur Prewitt Operator
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative flex gap-4 rounded-lg border border-charcoal/10 bg-cream/85 p-5 shadow-sm shadow-charcoal/5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-lg hover:shadow-charcoal/10"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap size={22} className="text-accent" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-charcoal">
                  SMK Bakti Nusantara 666
                </h3>
                <p className="text-charcoal/60 font-sans text-sm mt-1">
                  Rekayasa Perangkat Lunak (RPL)
                </p>
                <span className="text-charcoal/40 font-sans text-xs mt-2 block">2017 – 2020</span>
              </div>
            </motion.div>
          </div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="relative overflow-hidden border border-accent/20 bg-cream/80 rounded-xl p-6 shadow-xl shadow-charcoal/5 backdrop-blur-sm md:p-8">
              <div className="absolute right-[-2rem] top-[-2rem] h-24 w-24 rounded-full bg-accent/10" />
              <div className="flex items-center gap-3 mb-6">
                <Award size={20} className="text-accent" />
                <h3 className="font-serif text-lg text-charcoal">Certifications</h3>
              </div>
              <div className="space-y-4">
                {certs.map((cert, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <span className="whitespace-pre-line text-charcoal/70 font-sans text-sm">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
