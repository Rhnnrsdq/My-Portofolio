import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface Project {
  name: string;
  category: string;
  tools: string;
  description: string;
  bgColor: string;
  mockupType: 'browser' | 'room' | 'fitness';
  images: string[];
}

const projects: Project[] = [
  {
    name: 'La Shoped',
    category: 'E-Commerce Website',
    tools: 'Figma, PHP, Laravel, MySQL',
    description: 'A modern e-commerce platform designed with a clean, intuitive shopping experience featuring streamlined checkout flows and responsive product displays.',
    bgColor: 'bg-[#E8D5B7]',
    mockupType: 'browser',
    images: [
      '/projects/Lashoped/Lashoped%202.png',
      '/projects/Lashoped/Lashoped%201.png',
      '/projects/Lashoped/Lashoped%203.png',
    ],
  },
  {
    name: 'The Room',
    category: 'Interior / 3D Design',
    tools: 'Blender, Figma, Three.js, JavaScript, TypeScript',
    description: 'Immersive 3D interior visualization project showcasing realistic room designs with attention to lighting, materials, and spatial composition.',
    bgColor: 'bg-[#C9A882]',
    mockupType: 'room',
    images: [
      '/projects/The%20Room/The%20Room%201.png',
      '/projects/The%20Room/The%20Room%202.png',
      '/projects/The%20Room/The%20Room%203.png',
    ],
  },
  {
    name: 'Corbec Communication',
    category: 'Website Design',
    tools: 'Figma, Adobe Illustrator, Adobe Photoshop',
    description: 'Corporate website redesign for a communications agency, emphasizing brand identity, service showcases, and client engagement pathways.',
    bgColor: 'bg-[#B5C4B1]',
    mockupType: 'browser',
    images: [
      '/projects/Corbec/Corbec%201.png',
      '/projects/Corbec/Corbec%202.png',
      '/projects/Corbec/Corbec%203.png',
    ],
  },
  {
    name: 'BBPVP Bandung',
    category: 'Company Profile',
    tools: 'JavaScript, Figma, Vite, Generative AI',
    description: 'Professional company profile website for a government vocational training center, designed to communicate institutional values and program offerings.',
    bgColor: 'bg-[#D6D3D1]',
    mockupType: 'browser',
    images: [
      '/projects/BBPVP/BBPVP%201.png',
      '/projects/BBPVP/BBPVP%202.png',
      '/projects/BBPVP/BBPVP%203.png',
    ],
  },
  {
    name: 'FitPro Gym',
    category: 'Fitness App & Website',
    tools: 'Figma, Adobe Illustrator, Adobe Photoshop',
    description: 'Comprehensive fitness application and landing page design featuring workout tracking, membership management, and an engaging onboarding experience.',
    bgColor: 'bg-[#D4D0CA]',
    mockupType: 'fitness',
    images: [
      '/projects/Fitpro/Fitpro%203.png',
      '/projects/Fitpro/Fitpro%201.png',
      '/projects/Fitpro/Fitpro%202.png',
      '/projects/Fitpro/Fitpro%204.png',
      '/projects/Fitpro/Fitpro%205.png',
    ],
  },
];

const cardAccents = [
  'bg-[#E8D5B7]',
  'bg-[#C9A882]',
  'bg-[#B5C4B1]',
  'bg-[#D6D3D1]',
  'bg-[#D4D0CA]',
];

function BrowserMockup() {
  return (
    <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
      <rect x="8" y="8" width="104" height="74" rx="6" stroke="#1C1C1A" strokeWidth="1.5" opacity="0.25" />
      <rect x="8" y="8" width="104" height="16" rx="6" stroke="#1C1C1A" strokeWidth="1.5" opacity="0.25" />
      <line x1="8" y1="24" x2="112" y2="24" stroke="#1C1C1A" strokeWidth="1.5" opacity="0.25" />
      <circle cx="18" cy="16" r="2.5" fill="#1C1C1A" opacity="0.2" />
      <circle cx="26" cy="16" r="2.5" fill="#1C1C1A" opacity="0.2" />
      <circle cx="34" cy="16" r="2.5" fill="#1C1C1A" opacity="0.2" />
      <rect x="18" y="32" width="40" height="4" rx="2" fill="#1C1C1A" opacity="0.15" />
      <rect x="18" y="42" width="84" height="3" rx="1.5" fill="#1C1C1A" opacity="0.1" />
      <rect x="18" y="50" width="72" height="3" rx="1.5" fill="#1C1C1A" opacity="0.1" />
      <rect x="18" y="58" width="60" height="3" rx="1.5" fill="#1C1C1A" opacity="0.08" />
      <rect x="66" y="32" width="36" height="28" rx="3" fill="#1C1C1A" opacity="0.08" />
    </svg>
  );
}

function RoomMockup() {
  return (
    <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
      {/* Floor */}
      <path d="M10 70 L60 55 L110 70 L60 85 Z" stroke="#1C1C1A" strokeWidth="1.2" opacity="0.2" />
      {/* Back wall */}
      <line x1="10" y1="70" x2="10" y2="20" stroke="#1C1C1A" strokeWidth="1.2" opacity="0.2" />
      <line x1="110" y1="70" x2="110" y2="20" stroke="#1C1C1A" strokeWidth="1.2" opacity="0.2" />
      <line x1="10" y1="20" x2="110" y2="20" stroke="#1C1C1A" strokeWidth="1.2" opacity="0.2" />
      {/* Window */}
      <rect x="38" y="26" width="44" height="28" rx="2" stroke="#1C1C1A" strokeWidth="1.2" opacity="0.2" />
      <line x1="60" y1="26" x2="60" y2="54" stroke="#1C1C1A" strokeWidth="1" opacity="0.15" />
      <line x1="38" y1="40" x2="82" y2="40" stroke="#1C1C1A" strokeWidth="1" opacity="0.15" />
      {/* Plant */}
      <rect x="14" y="52" width="8" height="18" rx="1" fill="#1C1C1A" opacity="0.1" />
      <circle cx="18" cy="48" r="6" fill="#1C1C1A" opacity="0.08" />
      {/* Side table */}
      <rect x="88" y="52" width="16" height="3" rx="1" fill="#1C1C1A" opacity="0.12" />
      <rect x="92" y="55" width="2" height="15" fill="#1C1C1A" opacity="0.1" />
      <rect x="100" y="55" width="2" height="15" fill="#1C1C1A" opacity="0.1" />
    </svg>
  );
}

function FitnessMockup() {
  return (
    <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
      {/* Phone */}
      <rect x="36" y="8" width="32" height="60" rx="5" stroke="#1C1C1A" strokeWidth="1.5" opacity="0.25" />
      <rect x="40" y="18" width="24" height="42" rx="2" fill="#1C1C1A" opacity="0.06" />
      <circle cx="52" cy="13" r="1.5" fill="#1C1C1A" opacity="0.2" />
      {/* Phone content lines */}
      <rect x="44" y="22" width="16" height="2" rx="1" fill="#1C1C1A" opacity="0.12" />
      <rect x="44" y="28" width="12" height="2" rx="1" fill="#1C1C1A" opacity="0.08" />
      <rect x="44" y="34" width="16" height="8" rx="2" fill="#1C1C1A" opacity="0.06" />
      <rect x="44" y="46" width="10" height="2" rx="1" fill="#1C1C1A" opacity="0.08" />
      {/* Chart bars on right */}
      <rect x="78" y="50" width="6" height="24" rx="2" fill="#1C1C1A" opacity="0.1" />
      <rect x="88" y="38" width="6" height="36" rx="2" fill="#1C1C1A" opacity="0.12" />
      <rect x="98" y="44" width="6" height="30" rx="2" fill="#1C1C1A" opacity="0.1" />
      {/* Small stats dots on left */}
      <circle cx="22" cy="40" r="10" stroke="#1C1C1A" strokeWidth="1.2" opacity="0.12" />
      <path d="M22 30 A10 10 0 0 1 32 40" stroke="#1C1C1A" strokeWidth="2.5" opacity="0.15" strokeLinecap="round" />
      <rect x="14" y="56" width="16" height="2" rx="1" fill="#1C1C1A" opacity="0.08" />
      <rect x="14" y="62" width="12" height="2" rx="1" fill="#1C1C1A" opacity="0.06" />
    </svg>
  );
}

function ProjectMockup({ type }: { type: 'browser' | 'room' | 'fitness' }) {
  switch (type) {
    case 'room':
      return <RoomMockup />;
    case 'fitness':
      return <FitnessMockup />;
    default:
      return <BrowserMockup />;
  }
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const activeImage = selected?.images[activeImageIndex];
  const hasGallery = Boolean(selected && selected.images.length > 0);

  const openProject = (project: Project) => {
    setSelected(project);
    setActiveImageIndex(0);
  };

  const showPreviousImage = () => {
    if (!selected) return;

    setActiveImageIndex((current) => (
      current === 0 ? selected.images.length - 1 : current - 1
    ));
  };

  const showNextImage = () => {
    if (!selected) return;

    setActiveImageIndex((current) => (
      current === selected.images.length - 1 ? 0 : current + 1
    ));
  };

  return (
    <>
      <section id="projects" className="relative overflow-hidden py-24 md:py-32 px-6">
        <div className="absolute inset-0 bg-[#EFE8DD]" />
        <div className="absolute left-1/2 top-20 -translate-x-1/2 font-serif text-[16vw] leading-none text-transparent [-webkit-text-stroke:1px_rgba(181,101,29,0.18)] pointer-events-none">
          WORK
        </div>
        <div className="absolute left-[-4rem] top-28 h-52 w-52 rounded-full border border-accent/25" />
        <div className="absolute left-10 top-40 h-24 w-24 rounded-full bg-accent/10" />
        <div className="absolute right-[-3rem] top-48 h-40 w-40 rounded-full border border-charcoal/15" />
        <div className="absolute right-16 bottom-28 h-28 w-28 rounded-full bg-[#B5C4B1]/45" />
        <div className="absolute inset-x-0 top-[48%] h-64 -translate-y-1/2 bg-gradient-to-r from-[#E8D5B7]/70 via-cream/60 to-[#B5C4B1]/65" />
        <div className="absolute left-[8%] top-[46%] hidden h-28 w-[84%] -translate-y-1/2 rounded-full border border-accent/20 md:block" />
        <div className="absolute left-[14%] top-[54%] hidden h-12 w-[72%] -translate-y-1/2 rounded-full border border-charcoal/10 md:block" />
        <div className="absolute left-0 top-[55%] h-px w-full bg-gradient-to-r from-transparent via-accent/45 to-transparent" />
        <div className="absolute left-[12%] top-[34%] h-3 w-3 rotate-45 bg-accent/40" />
        <div className="absolute left-[32%] top-[59%] h-2 w-2 rotate-45 bg-charcoal/25" />
        <div className="absolute right-[26%] top-[35%] h-3 w-3 rotate-45 bg-accent/35" />
        <div className="absolute right-[10%] top-[62%] h-2 w-2 rotate-45 bg-charcoal/25" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 font-sans text-[10px] tracking-[0.5em] text-accent/45">
          SELECTED PROJECTS
        </div>
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(circle, #1C1C1A 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
        <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
          {/* Section header: left label+heading, right description */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <p className="text-accent text-sm tracking-[0.3em] uppercase font-sans mb-3">Projects</p>
              <h2 className="font-serif text-[clamp(1.75rem,4vw,3rem)] text-charcoal">
                Selected work
              </h2>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-charcoal/50 font-sans text-sm max-w-sm leading-relaxed"
            >
              A curated collection of projects spanning web design, 3D visualization, and mobile application development.
            </motion.p>
          </div>

          {/* Cards: 5 columns on desktop, horizontal scroll on mobile */}
          <div className="relative rounded-xl border border-accent/20 bg-cream/75 p-4 shadow-xl shadow-charcoal/10 backdrop-blur-sm md:p-5">
            <div className="absolute inset-x-6 top-1/2 hidden h-24 -translate-y-1/2 rounded-lg bg-gradient-to-r from-accent/20 via-cream to-[#B5C4B1]/35 md:block" />
            <div className="flex gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:grid md:grid-cols-5 pb-4 md:pb-0 relative">
            {projects.map((project, i) => (
              <motion.button
                key={project.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.08 * i }}
                onClick={() => openProject(project)}
                className="group relative text-left flex-shrink-0 w-[75vw] max-w-[220px] md:w-auto snap-start cursor-pointer rounded-xl p-2 transition-all duration-300 hover:-translate-y-2 hover:bg-cream hover:shadow-xl hover:shadow-charcoal/10"
              >
                {i < projects.length - 1 && (
                  <span className="absolute -right-5 top-[34%] z-20 hidden h-px w-5 bg-accent/45 transition-all duration-300 group-hover:bg-accent md:block">
                    <span className="absolute -right-1 -top-[3px] h-2 w-2 rotate-45 border border-accent/45 bg-cream transition-all duration-300 group-hover:border-accent group-hover:bg-accent" />
                  </span>
                )}
                <span className={`absolute -inset-1 ${cardAccents[i]} rounded-xl opacity-35 transition-all duration-300 group-hover:-inset-2 group-hover:opacity-60`} />
                <span className="absolute inset-2 rounded-lg border border-cream/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {/* Mockup area */}
                <div className={`relative aspect-square ${project.bgColor} rounded-lg overflow-hidden flex items-center justify-center border border-cream/70 shadow-md shadow-charcoal/10 transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-2xl group-hover:shadow-charcoal/15`}>
                  <div className="absolute inset-0 z-10 bg-gradient-to-br from-cream/35 via-transparent to-charcoal/20 opacity-85 transition-opacity duration-300 group-hover:opacity-25" />
                  {project.images[0] ? (
                    <img
                      src={project.images[0]}
                      alt={`${project.name} preview`}
                      className="relative h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                    />
                  ) : (
                    <div className="relative h-full w-full p-6 transition-transform duration-500 group-hover:scale-[1.08]">
                      <ProjectMockup type={project.mockupType} />
                    </div>
                  )}
                </div>
                {/* Card text */}
                <div className="mt-4">
                  <span className="text-accent text-[10px] font-sans tracking-[0.2em] uppercase">{project.category}</span>
                  <h3 className="font-serif text-charcoal text-[clamp(0.95rem,1.2vw,1.15rem)] mt-1">{project.name}</h3>
                  <p className="text-charcoal/40 font-sans text-xs mt-1.5 leading-relaxed line-clamp-2">{project.description}</p>
                </div>
              </motion.button>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 modal-overlay bg-charcoal/40"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-cream rounded-xl max-w-lg w-full shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <div className="aspect-[4/3] flex items-center justify-center overflow-hidden">
                  {activeImage ? (
                    <img
                      src={activeImage}
                      alt={`${selected.name} project image ${activeImageIndex + 1}`}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="h-full w-full p-10">
                      <ProjectMockup type={selected.mockupType} />
                    </div>
                  )}
                </div>
                {hasGallery && selected.images.length > 1 && (
                  <>
                    <button
                      onClick={showPreviousImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-charcoal/55 text-cream rounded-full p-2 hover:bg-charcoal/75 transition-colors"
                      aria-label="Show previous project image"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={showNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-charcoal/55 text-cream rounded-full p-2 hover:bg-charcoal/75 transition-colors"
                      aria-label="Show next project image"
                    >
                      <ChevronRight size={18} />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-charcoal/55 px-3 py-2">
                      {selected.images.map((image, index) => (
                        <button
                          key={image}
                          onClick={() => setActiveImageIndex(index)}
                          className={`h-2 rounded-full transition-all ${
                            activeImageIndex === index ? 'w-5 bg-cream' : 'w-2 bg-cream/50 hover:bg-cream/75'
                          }`}
                          aria-label={`Show project image ${index + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 bg-charcoal/50 text-cream rounded-full p-2 hover:bg-charcoal/70 transition-colors"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-serif text-2xl text-charcoal">{selected.name}</h3>
                <p className="text-accent font-sans text-sm mt-1">{selected.category}</p>
                <p className="text-charcoal/60 font-sans text-sm mt-4 leading-relaxed">{selected.description}</p>
                <div className="mt-5 flex items-center gap-2">
                  <span className="text-charcoal/40 font-sans text-xs uppercase tracking-wider">Tools:</span>
                  <span className="bg-accent/10 text-accent text-xs font-sans font-medium px-3 py-1 rounded-full">
                    {selected.tools}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
