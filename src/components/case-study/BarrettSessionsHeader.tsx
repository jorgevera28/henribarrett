import React from 'react';
import { AppView } from '../../types';
import { UmanaBurstIcon } from './UmanaBurstIcon';

export interface BarrettSessionsHeaderProps {
  theme?: "dark" | "light";
  activeViewMode: 'reading' | 'visual';
  setActiveViewMode: (mode: 'reading' | 'visual') => void;
  onNavigate: (view: AppView) => void;
  onSeeAllProjects?: () => void;
}

export const BarrettSessionsHeader: React.FC<BarrettSessionsHeaderProps> = ({
  activeViewMode,
  setActiveViewMode,
  onNavigate,
  onSeeAllProjects,
}) => {
  return (
    <header className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between select-none bg-black text-white transition-colors duration-500">
      
      {/* 1. FULL WIDTH BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-black">
        <img
          src="/images/opt_SG_Barrett_Sessions_47bb38c5.webp"
          alt="Barrett Sessions kinetic halftone live sound visual"
          className="w-full h-full object-cover object-center"
          fetchPriority="high"
          decoding="sync"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/65 pointer-events-none" />
      </div>

      {/* 2. MARQUEE GIGANTE SUPERIOR: BARRETT ✹ SESSIONS */}
      <div className="relative z-20 w-full overflow-hidden pt-24 sm:pt-28 select-none pointer-events-none">
        <div 
          className="flex w-max animate-marquee-left whitespace-nowrap will-change-transform items-center"
          style={{ animationDuration: '34s' }}
        >
          {[0, 1].map((setIndex) => (
            <div key={setIndex} className="flex items-center shrink-0">
              {[0, 1, 2].map((repIndex) => (
                <div key={repIndex} className="flex items-center shrink-0">
                  {/* WORD 1: BARRETT */}
                  <span className="text-[13vw] sm:text-[12vw] md:text-[11.5vw] font-[450] uppercase tracking-[-0.035em] leading-none text-white font-sans pr-4 sm:pr-8 md:pr-10">
                    BARRETT
                  </span>
                  {/* SUNBURST ICON */}
                  <div className="pr-4 sm:pr-8 md:pr-10 flex items-center justify-center">
                    <UmanaBurstIcon className="w-[8vw] h-[8vw] min-w-[45px] min-h-[45px] max-w-[120px] max-h-[120px] text-white animate-[spin_24s_linear_infinite]" />
                  </div>
                  {/* WORD 2: SESSIONS */}
                  <span className="text-[13vw] sm:text-[12vw] md:text-[11.5vw] font-[450] uppercase tracking-[-0.035em] leading-none text-white font-sans pr-4 sm:pr-8 md:pr-10">
                    SESSIONS
                  </span>
                  {/* SUNBURST ICON */}
                  <div className="pr-4 sm:pr-8 md:pr-10 flex items-center justify-center">
                    <UmanaBurstIcon className="w-[8vw] h-[8vw] min-w-[45px] min-h-[45px] max-w-[120px] max-h-[120px] text-white animate-[spin_24s_linear_infinite]" />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. SECCIÓN CENTRAL: TEXTO INTRODUCTORIO */}
      <div className="relative z-20 w-full px-6 sm:px-10 md:px-14 lg:px-20 py-8 sm:py-12 md:py-16 flex flex-col justify-center flex-1">
        <h1 className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.25rem] lg:text-[3.5rem] xl:text-[3.85rem] font-[400] tracking-[-0.035em] leading-[1.05] text-white max-w-[950px]">
          Welcome to Barrett Sessions, a vibrant musical platform that celebrates local talent through live performances streamed from our offices.
        </h1>
      </div>

      {/* 4. BOTTOM BAR: (SCROLL) A LA IZQUIERDA, SWITCHER AL MEDIO Y 'SEE ALL PROJECTS' A LA DERECHA */}
      <div className="relative z-20 w-full px-6 sm:px-10 md:px-14 lg:px-20 pb-8 sm:pb-12 flex items-center justify-between text-sm sm:text-base text-white">
        <span className="font-bold tracking-tight uppercase text-white">
          (SCROLL)
        </span>

        {/* CONTENEDOR SWITCHER PILL (READING VIEW / VISUAL VIEW) CENTRADO */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center">
          <div className="inline-flex items-center rounded-full p-1 border border-white/40 bg-black/35 backdrop-blur-md shadow-2xl transition-all">
            
            {/* OPCIÓN 1: READING VIEW */}
            <button
              type="button"
              onClick={() => setActiveViewMode('reading')}
              className={`px-6 sm:px-8 py-3 rounded-full text-sm sm:text-[0.95rem] font-normal transition-all duration-300 cursor-pointer ${
                activeViewMode === 'reading'
                  ? "bg-white text-black shadow-sm font-medium"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Reading View
            </button>

            {/* OPCIÓN 2: VISUAL VIEW */}
            <button
              type="button"
              onClick={() => setActiveViewMode('visual')}
              className={`px-6 sm:px-8 py-3 rounded-full text-sm sm:text-[0.95rem] font-normal transition-all duration-300 cursor-pointer ${
                activeViewMode === 'visual'
                  ? "bg-white text-black shadow-sm font-medium"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Visual view
            </button>

          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (onSeeAllProjects) onSeeAllProjects();
            else onNavigate('work');
          }}
          className="animated-underline pb-0.5 font-medium cursor-pointer text-white"
        >
          See all projects
        </button>
      </div>

    </header>
  );
};
