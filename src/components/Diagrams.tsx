import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, Scale, Landmark, BookOpen } from 'lucide-react';

export const TimelineDiagram: React.FC = () => {
  const [activeEra, setActiveEra] = useState<string>('1948');
  
  const eras = [
    { id: '1948', title: 'The Foundation', desc: 'The University College Ibadan is established. The Students Union is formed shortly after as the first in Nigeria, setting the precedent for student activism.', icon: <Landmark size={20}/> },
    { id: '1971', title: 'Kunle Adepeju', desc: 'A dark day. Kunle Adepeju becomes the first student martyr in Nigeria during a protest against cafeteria management and poor welfare conditions.', icon: <Users size={20}/> },
    { id: '1978', title: 'Ali Must Go', desc: 'UI students play a central role in the nationwide "Ali Must Go" protests against education commercialization, solidifying the Aluta spirit.', icon: <Scale size={20}/> },
    { id: '2024', title: 'Digital Era', desc: 'The Union evolves, embracing technology for elections (e-voting) and digital archives while maintaining its fierce advocacy for welfare.', icon: <Calendar size={20}/> },
  ];

  return (
    <div className="flex flex-col items-center p-8 md:p-12 bg-nobel-cream rounded-3xl border border-nobel-gold/30 my-8 w-full relative overflow-hidden">
      <h3 className="font-editorial text-2xl mb-2 text-ui-blue relative z-10">Historical Timeline</h3>
      <p className="text-sm text-stone-500 mb-8 text-center max-w-md relative z-10">
        Trace the pivotal moments that shaped the Union.
      </p>
      
      <div className="relative w-full max-w-2xl z-10">
         <div className="absolute top-8 left-0 w-full h-px bg-gradient-to-r from-nobel-gold via-nobel-gold/50 to-nobel-gold"></div>
         
         <div className="flex justify-between relative z-10 px-2">
             {eras.map((era) => (
                 <motion.button
                    key={era.id}
                    onClick={() => setActiveEra(era.id)}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex flex-col items-center gap-3 relative group outline-none"
                 >
                     {activeEra === era.id && (
                        <>
                            <motion.div
                                layoutId="glow"
                                className="absolute top-0 w-16 h-16 rounded-full bg-nobel-gold/20 blur-md -z-10"
                                transition={{ duration: 0.3 }}
                            />
                            <motion.div
                                className="absolute top-0 w-16 h-16 rounded-full border-2 border-nobel-gold/50 -z-10"
                                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                            />
                        </>
                     )}

                     <motion.div 
                        className={`w-16 h-16 rounded-full flex items-center justify-center border-4 transition-colors duration-300 bg-white z-10 ${
                            activeEra === era.id 
                            ? 'border-nobel-gold text-ui-blue shadow-lg' 
                            : 'border-stone-200 text-stone-400 group-hover:border-ui-blue group-hover:text-ui-blue'
                        }`}
                        animate={{ 
                            borderColor: activeEra === era.id ? '#C5A059' : '#E7E5E4',
                            backgroundColor: activeEra === era.id ? '#FFFFFF' : '#FFFFFF',
                            scale: activeEra === era.id ? 1.1 : 1
                        }}
                     >
                        {era.icon}
                     </motion.div>
                     
                     <div className="flex flex-col items-center">
                        <span className={`text-sm font-bold font-serif transition-colors duration-300 ${activeEra === era.id ? 'text-ui-blue' : 'text-stone-400 group-hover:text-stone-600'}`}>
                            {era.id}
                        </span>
                        {activeEra === era.id && (
                            <motion.div 
                                layoutId="dot" 
                                className="w-1.5 h-1.5 bg-nobel-gold rounded-full mt-1"
                            />
                        )}
                     </div>
                 </motion.button>
             ))}
         </div>
      </div>

      <div className="mt-8 w-full max-w-lg min-h-[140px] text-center perspective-1000 z-10">
         <AnimatePresence mode="wait">
             {eras.map((era) => activeEra === era.id && (
                 <motion.div
                    key={era.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    className="bg-stone-50 p-6 rounded-2xl border border-stone-100 shadow-sm"
                 >
                     <h4 className="font-serif text-xl text-ui-blue mb-2">{era.title}</h4>
                     <p className="text-stone-600 leading-relaxed">{era.desc}</p>
                 </motion.div>
             ))}
         </AnimatePresence>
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
