import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const experiences = [
  {
    title: 'Operational Control Staff',
    company: 'PT. POS Indonesia',
    period: 'Okt 2025 – Apr 2026',
    description: 'Operational Monitoring: Monitored and controlled daily logistics operations, ensuring service performance met SLA standards across all regions. Problem Handling & Coordination: Detected real-time operational disruptions (such as delays or failed deliveries) and coordinated with field and regional teams for fast and effective resolution. Data Analysis & Reporting: Collected, validated, and analyzed delivery and operational performance data to identify delays, failed shipments, and operational efficiency, then presented findings through reports and dashboards. System & Performance Optimization: Maintained data accuracy across multiple systems, supported automation processes, and collaborated with the IT team to improve operational dashboards and data integration workflows.',
  },
  {
    title: 'Project-Based Learning (PBL)',
    company: 'BBPVP Bandung & DIN Creative Agency',
    period: 'Agu 2025 – Sep 2025',
    description: "Learned and directly applied AI tools for visual content creation and business applications. Created article content for the company's official website.",
  },
  {
    title: 'UI/UX Designer',
    company: 'PT. Corbec Communication',
    period: 'Sep 2023 – Nov 2023',
    description: 'Created designs and prototypes that accelerated project timelines. Developed an intuitive interface design system that improved team efficiency and consistency. Delivered designs that secured company approval and ensured an optimal user experience.',
  },
  {
    title: 'Staff Administrasi',
    company: 'BP3TKI Bandung',
    period: 'Jan 2019 – Feb 2019',
    description: 'Assisted in preparing data related to registered migrant workers at the institution. Responsible for managing administrative data between the institution and migrant workers.',
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="experience" className="relative overflow-hidden py-24 md:py-32 px-6 bg-[#EFE8DD]">
      <div className="absolute left-[-6rem] top-20 h-72 w-72 rounded-full border border-charcoal/10" />
      <div className="absolute right-[-4rem] bottom-20 h-56 w-56 rounded-full bg-accent/10" />
      <div className="absolute right-16 top-28 font-serif text-[11vw] leading-none text-transparent opacity-80 [-webkit-text-stroke:1px_rgba(28,28,26,0.12)] pointer-events-none">
        JOURNEY
      </div>
      <div className="absolute inset-x-0 top-1/2 h-64 -translate-y-1/2 bg-gradient-to-r from-[#E8D5B7]/45 via-cream/50 to-[#B5C4B1]/35" />
      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase font-sans mb-3">Experience</p>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3rem)] text-charcoal mb-16">
            Where I've worked
          </h2>
        </motion.div>

        <div className="relative rounded-xl border border-accent/15 bg-cream/70 p-6 pl-10 shadow-xl shadow-charcoal/5 backdrop-blur-sm md:p-8 md:pl-12">
          <div className="timeline-line" />
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="relative mb-12 last:mb-0"
            >
              <div className={`timeline-dot ${i === 0 ? 'timeline-dot-active' : ''}`} style={{ top: '6px' }} />
              <div className="ml-8 rounded-lg border border-charcoal/10 bg-cream/80 p-5 shadow-sm shadow-charcoal/5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-lg hover:shadow-charcoal/10">
                <span className="text-accent text-xs font-sans tracking-wider uppercase">{exp.period}</span>
                <h3 className="font-serif text-[clamp(1.1rem,2vw,1.4rem)] text-charcoal mt-1">{exp.title}</h3>
                <p className="text-charcoal/60 font-sans text-sm mt-0.5">{exp.company}</p>
                <p className="text-charcoal/50 font-sans text-sm mt-3 leading-relaxed max-w-lg text-justify">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
