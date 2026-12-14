import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Calendar, Users, Scale, Landmark, BookOpen } from 'lucide-react';

export const TimelineDiagram: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const eras = [
    { id: '1948', title: 'The Foundation', chapter: 'The beginning', desc: 'The University College Ibadan is established. The Students Union is formed shortly after as the first in Nigeria, setting the precedent for student activism.', icon: Landmark },
    { id: '1971', title: 'Kunle Adepeju', chapter: 'A student martyr', desc: 'Kunle Adepeju becomes the first student martyr in Nigeria during a protest against cafeteria management and poor welfare conditions.', icon: Users },
    { id: '1978', title: 'Ali Must Go', chapter: 'A national movement', desc: 'UI students play a central role in the nationwide “Ali Must Go” protests against education commercialization, solidifying the Aluta spirit.', icon: Scale },
    { id: '2024', title: 'Digital Era', chapter: 'The next chapter', desc: 'The Union evolves, embracing technology for elections (e-voting) and digital archives while maintaining its fierce advocacy for welfare.', icon: Calendar },
  ];
  const activeEra = eras[activeIndex];
  const ActiveIcon = activeEra.icon;

  return (
    <div className="my-8 w-full overflow-hidden rounded-2xl border border-[#e2d9c9] bg-[#f7f4ec] shadow-[0_24px_70px_rgba(0,31,61,0.08)]">
      <div className="flex flex-col gap-3 border-b border-[#e2d9c9] px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-amber-800">Union chronicle <span className="px-1 text-nobel-gold">/</span> 1948—today</p>
          <h3 className="mt-2 font-editorial text-2xl text-ui-blue sm:text-3xl">A living record of Aluta</h3>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Four chapters <span className="px-1 text-nobel-gold">·</span> Select to explore</p>
      </div>

      <div className="grid md:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="bg-ui-blue px-4 py-5 text-white sm:px-5 sm:py-6 md:px-5 md:py-7">
          <div className="mb-4 hidden items-center justify-between px-3 md:flex">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/50">Chapter index</p>
            <span className="font-mono text-[9px] tracking-[0.15em] text-nobel-gold">01—04</span>
          </div>
          <div role="group" aria-label="Select a historical milestone" className="relative grid grid-cols-4 gap-1 md:grid-cols-1 md:gap-1">
            <div aria-hidden="true" className="absolute bottom-5 left-[1.22rem] top-5 hidden w-px bg-white/15 md:block" />
            {eras.map((era, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={era.id}
                  type="button"
                  aria-current={isActive ? 'step' : undefined}
                  aria-controls="historical-milestone-detail"
                  aria-label={`${era.id}: ${era.title}`}
                  onClick={() => setActiveIndex(index)}
                  className={`group relative flex min-w-0 flex-col items-center gap-1 rounded-lg px-1 py-2 text-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nobel-gold md:flex-row md:gap-4 md:px-3 md:py-4 md:text-left ${isActive ? 'bg-white/[0.09] text-white' : 'text-white/60 hover:bg-white/[0.05] hover:text-white'}`}
                >
                  <span className={`relative z-10 grid size-6 shrink-0 place-items-center rounded-full border bg-ui-blue transition-colors md:size-7 ${isActive ? 'border-nobel-gold text-nobel-gold' : 'border-white/25 text-white/35 group-hover:border-white/60 group-hover:text-white/80'}`}>
                    <span className="font-mono text-[8px]">0{index + 1}</span>
                  </span>
                  <span className="min-w-0 md:flex md:flex-col">
                    <span className={`font-editorial text-sm leading-none sm:text-base md:text-xl ${isActive ? 'text-nobel-gold' : ''}`}>{era.id}</span>
                    <span className="mt-1 block text-[8px] leading-tight sm:text-[10px] md:mt-1.5 md:text-xs">{era.title}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="relative isolate flex min-h-[25rem] min-w-0 flex-col justify-between overflow-hidden bg-[#fffdfa] px-5 py-7 sm:px-8 sm:py-9 md:min-h-[28rem] md:px-10 md:py-10">
          <span aria-hidden="true" className="pointer-events-none absolute -right-2 top-0 -z-10 select-none font-editorial text-[9rem] leading-none tracking-[-0.08em] text-ui-blue/[0.035] sm:-right-4 sm:text-[12rem] md:-right-6 md:-top-5 md:text-[16rem]">{activeEra.id}</span>
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-amber-800">Selected chapter <span className="px-1 text-nobel-gold">/</span> 0{activeIndex + 1}</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">{activeEra.chapter}</p>
            </div>
            <div className="grid size-11 shrink-0 place-items-center rounded-full border border-[#e5dccd] bg-[#f7f4ec] text-nobel-gold sm:size-13">
              <ActiveIcon size={20} strokeWidth={1.5} aria-hidden="true" />
            </div>
          </div>

          <div id="historical-milestone-detail" aria-live="polite" aria-atomic="true" className="relative z-10 my-8 min-h-[9.5rem]">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeEra.id}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: 'easeOut' }}
              >
                <h4 className="font-editorial text-3xl leading-[1.04] tracking-tight text-ui-blue sm:text-4xl md:text-5xl">{activeEra.title}</h4>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base md:mt-5">{activeEra.desc}</p>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="relative z-10">
            <div aria-hidden="true" className="mb-5 flex gap-1.5">
              {eras.map((era, index) => <span key={era.id} className={`h-1 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none ${index <= activeIndex ? 'bg-nobel-gold' : 'bg-[#e8e1d6]'}`} />)}
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-[#e7dfd2] pt-4">
              <button
                type="button"
                onClick={() => setActiveIndex((index) => Math.max(0, index - 1))}
                disabled={activeIndex === 0}
                className="inline-flex min-h-10 items-center gap-2 text-[9px] font-bold uppercase tracking-[0.14em] text-ui-blue transition-colors hover:text-amber-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-nobel-gold focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:text-slate-300 sm:text-[10px]"
              >
                <span aria-hidden="true" className="text-base">←</span><span className="hidden sm:inline">Previous chapter</span><span className="sm:hidden">Previous</span>
              </button>
              <span className="shrink-0 font-mono text-[9px] tracking-[0.16em] text-slate-400">{String(activeIndex + 1).padStart(2, '0')} / {String(eras.length).padStart(2, '0')}</span>
              <button
                type="button"
                onClick={() => setActiveIndex((index) => Math.min(eras.length - 1, index + 1))}
                disabled={activeIndex === eras.length - 1}
                className="inline-flex min-h-10 items-center gap-2 text-[9px] font-bold uppercase tracking-[0.14em] text-ui-blue transition-colors hover:text-amber-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-nobel-gold focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:text-slate-300 sm:text-[10px]"
              >
                <span className="hidden sm:inline">Next chapter</span><span className="sm:hidden">Next</span><span aria-hidden="true" className="text-base">→</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export const StructureDiagram: React.FC = () => {
  const [expandedArm, setExpandedArm] = useState<string | null>(null);
  const arms = [
    {
      id: 'cec',
      number: '01',
      title: 'The CEC',
      branch: 'Executive Council',
      summary: 'Turns Union decisions into action and coordinates day-to-day representation.',
      detail: 'Led by the President, the CEC handles administration, student welfare, and implementation of Union policy.',
      icon: <Landmark size={23} aria-hidden="true" />,
      accent: 'text-nobel-gold',
    },
    {
      id: 'src',
      number: '02',
      title: 'The SRC',
      branch: 'Student Representative Council',
      summary: 'Brings faculty and hall voices into the Union’s decisions and legislation.',
      detail: 'Representatives deliberate on student concerns, make Union laws, and hold the executive to account.',
      icon: <Users size={23} aria-hidden="true" />,
      accent: 'text-ui-blue',
    },
    {
      id: 'judiciary',
      number: '03',
      title: 'The Judiciary',
      branch: 'Judicial Arm',
      summary: 'Interprets the Union Constitution and helps uphold due process.',
      detail: 'The judicial arm addresses constitutional questions and supports fair resolution of internal disputes.',
      icon: <Scale size={23} aria-hidden="true" />,
      accent: 'text-stone-600',
    },
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {arms.map((arm, index) => {
          const isExpanded = expandedArm === arm.id;
          const panelId = `union-arm-detail-${arm.id}`;

          return (
            <motion.article
              key={arm.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative flex min-h-[330px] flex-col border border-slate-200 bg-white p-6 text-left transition-colors duration-300 hover:border-nobel-gold/60 sm:p-7"
            >
              <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-nobel-gold transition-transform duration-300 group-hover:scale-x-100 group-focus-within:scale-x-100" />
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] tracking-[0.18em] text-slate-400">{arm.number} <span className="text-nobel-gold">/</span> 03</span>
                <div className={`grid size-12 place-items-center border border-slate-200 bg-nobel-cream ${arm.accent}`}>
                  {arm.icon}
                </div>
              </div>

              <div className="mt-9">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">{arm.branch}</p>
                <h3 className="font-editorial text-3xl text-ui-blue sm:text-4xl">{arm.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{arm.summary}</p>
              </div>

              <motion.div
                id={panelId}
                aria-labelledby={`union-arm-toggle-${arm.id}`}
                aria-hidden={!isExpanded}
                initial={false}
                animate={isExpanded ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-nobel-gold">Core role</p>
                  <p className="text-sm leading-relaxed text-slate-600">{arm.detail}</p>
                </div>
              </motion.div>

              <button
                type="button"
                id={`union-arm-toggle-${arm.id}`}
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => setExpandedArm(isExpanded ? null : arm.id)}
                className="mt-auto flex w-full items-center justify-between border-t border-slate-200 pt-5 text-left text-[10px] font-bold uppercase tracking-[0.18em] text-ui-blue transition-colors hover:text-nobel-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-nobel-gold focus-visible:outline-offset-4"
              >
                <span>{isExpanded ? 'Hide role details' : 'Explore role'}</span>
                <span className={`font-sans text-xl leading-none transition-transform ${isExpanded ? 'rotate-45' : 'group-hover:translate-x-1'}`} aria-hidden="true">+</span>
              </button>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
};

export const PopulationChart: React.FC = () => {
    const data = [
        { year: 1948, count: 1, label: 'Pioneers' },
        { year: 1960, count: 3, label: 'Independence' },
        { year: 1990, count: 6, label: 'Expansion' },
        { year: 2024, count: 8, label: 'Present Day' }
    ];
    
    return (
        <div className="flex flex-col md:flex-row gap-8 items-center p-8 bg-ui-blue text-stone-100 rounded-3xl my-8 border border-ui-dark shadow-lg w-full">
            <div className="flex-1 min-w-[240px]">
                <h3 className="font-serif text-xl mb-2 text-nobel-gold">The Growing Legion</h3>
                <p className="text-stone-400 text-sm mb-4 leading-relaxed">
                    From a humble beginning of 104 students in 1948, the Union now represents the interests of over 35,000 intellectuals. "Greatest Uites" are a force to be reckoned with.
                </p>
                <div className="flex items-center gap-3 mt-4">
                    <BookOpen className="text-nobel-gold" size={20} />
                    <span className="text-xs font-bold tracking-widest uppercase text-stone-500">Knowledge & Service</span>
                </div>
            </div>
            
            <div className="relative w-full md:w-96 h-64 bg-ui-dark/50 rounded-3xl border border-ui-dark/50 overflow-hidden p-6">
               <div className="flex items-end justify-around h-full px-4 pb-0">
                    {data.map((item, i) => (
                        <div key={item.year} className="flex flex-col items-center gap-2">
                            <motion.div 
                                initial={{ height: 0 }}
                                whileInView={{ height: `${item.count * 10}%` }}
                                transition={{ duration: 1, delay: i * 0.2 }}
                                className={`w-12 md:w-16 rounded-t-md ${i === 3 ? 'bg-nobel-gold' : 'bg-white/20'}`}
                            ></motion.div>
                            <span className="text-xs font-mono text-stone-400">{item.year}</span>
                        </div>
                    ))}
               </div>
            </div>
        </div>
    )
};
