import React from 'react';
import { AppView } from '../../types';
import { MaskTextReveal } from '../MaskTextReveal';

interface RappiReadingViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

export const RappiReadingView: React.FC<RappiReadingViewProps> = ({ 
  theme = "light"
}) => {
  const isDark = theme === "dark";

  return (
    <div className={`w-full transition-colors duration-500 ${isDark ? "bg-[#0a0a0a] text-[#F3F4F6]" : "bg-white text-[#111111]"} pb-20 sm:pb-28`}>
      
      {/* READING VIEW 2-COLUMN LAYOUT */}
      <section className="w-full px-4 sm:px-6 md:px-10 max-w-[1920px] mx-auto pt-24 sm:pt-32">
        <div className="flex flex-col md:flex-row gap-10 lg:gap-16 xl:gap-24 items-start relative">

          {/* COLUMNA IZQUIERDA: Galería de 1 columna con todas las imágenes actualizadas */}
          <div className="w-full md:w-[38%] lg:w-[36%] xl:w-[35%] flex flex-col gap-3 sm:gap-4 shrink-0">
            
            {/* 01: Cyclist Hero Illustration */}
            <div className="w-full overflow-hidden bg-[#EDF4FC]">
              <img
                src="/images/rappi_mod_01_cyclist_hero.webp"
                alt="Rappi Cyclist Hero Illustration"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 02: Flyer Mockup */}
            <div className="w-full overflow-hidden bg-[#D9D9DB]">
              <img
                src="/images/rappi_mod_02a_flyer.webp"
                alt="The Secret Routine Flyer Mockup"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 03: Holding Clipboard */}
            <div className="w-full overflow-hidden bg-[#FF5E45]">
              <img
                src="/images/rappi_mod_02b_clipboard.webp"
                alt="Athlete Holding The Secret Routine Clipboard"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 04: 3D Isometric Spinning Studio */}
            <div className="w-full overflow-hidden bg-[#FF553E]">
              <img
                src="/images/rappi_mod_03_3d_studio.webp"
                alt="3D Isometric Architectural Render of Rappi Spinning Studio"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 05: LED Studio */}
            <div className="w-full overflow-hidden bg-black">
              <img
                src="/images/rappi_mod_04_led_studio.webp"
                alt="LED Screen Wall Spinning Studio"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 06: Fridge Recipe */}
            <div className="w-full overflow-hidden bg-[#ededed]">
              <img
                src="/images/rappi_mod_05a_fridge.webp"
                alt="Recetario Turbo-Fresh Fridge Mockup"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 07: Neon Moss Wall */}
            <div className="w-full overflow-hidden bg-[#102414]">
              <img
                src="/images/rappi_mod_05b_neon_moss.webp"
                alt="Turbo-Fresh 10 Min Neon Foliage Wall"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 08: Instagram Stories Trio */}
            <div className="w-full overflow-hidden bg-[#FF553E]">
              <img
                src="/images/rappi_mod_06_stories_trio.webp"
                alt="Rappi Turbo-Fresh Instagram Stories Showcase"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>

          {/* COLUMNA DERECHA: Bloque editorial fijo */}
          <div className="w-full md:w-[62%] lg:w-[64%] xl:w-[65%] md:sticky md:top-28 flex flex-col max-w-[780px] lg:pl-8 xl:pl-14">
            
            {/* ================= SECCIÓN (01) PROJECT OVERVIEW ================= */}
            <div className="flex flex-col">
              <div className={`text-[13px] sm:text-[14px] font-normal leading-tight ${isDark ? 'text-white/85' : 'text-black'} select-none mb-6 sm:mb-8`}>
                <p>(01)</p>
                <p className="mt-4">Project</p>
                <p>Overview</p>
              </div>
              
              <MaskTextReveal
                as="h1"
                className={`text-[1.75rem] sm:text-[2.15rem] md:text-[2.45rem] lg:text-[2.75rem] font-[400] tracking-[-0.03em] leading-[1.12] ${isDark ? 'text-white' : 'text-black'}`}
                text="Rappi asked us to think in an event concept for the Turbo Fresh platform launch, the event was an activation with a spinning class that revealed “The Secret Routine” of the brand's delivery riders."
              />
              
              <div className={`flex flex-col gap-5 text-[0.95rem] sm:text-[1.05rem] ${isDark ? 'text-gray-300' : 'text-[#222222]'} font-light leading-[1.6] mt-8 sm:mt-10`}>
                <MaskTextReveal
                  as="p"
                  delay={0.14}
                  text="We were involved in the whole project from concept, key visual, kits and production."
                />
                <MaskTextReveal
                  as="p"
                  delay={0.22}
                  text="For the “Secret Routine” at the launch of Rappi’s Turbo Fresh platform, we developed the key visual and the whole concept around a loose and dynamic illustrations style that somehow represented the speed of the service to arrive in 10 minutes . The illustrations were animated and used to integrate them into the venue’s stage, to ensure a seamless and immersive experience for the participants."
                />
              </div>
            </div>

            {/* ================= DETAILS TABLE ================= */}
            <div className="flex flex-col text-[0.875rem] sm:text-[0.95rem] mt-10 sm:mt-12">
              <div className={`pb-3 border-b ${isDark ? 'border-white/20 text-white/90' : 'border-black/25 text-black'} font-normal tracking-wide`}>
                <span>(DETAILS)</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${isDark ? 'border-white/20' : 'border-black/20'}`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Type</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Brand</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${isDark ? 'border-white/20' : 'border-black/20'}`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Year</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>2021</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${isDark ? 'border-white/20' : 'border-black/20'}`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Country</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Perú</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${isDark ? 'border-white/20' : 'border-black/20'}`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Sources</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'} text-right`}>Production, Event</span>
              </div>
            </div>

            {/* ================= SECCIÓN (02) BRANDING EXPERIENCES ================= */}
            <div className="flex flex-col mt-14 sm:mt-16">
              <div className={`text-[13px] sm:text-[14px] font-normal leading-tight ${isDark ? 'text-white/85' : 'text-black'} select-none mb-6 sm:mb-8`}>
                <p>(02)</p>
                <p className="mt-4">Branding</p>
                <p>Experiences</p>
              </div>

              <h2 className={`text-[1.65rem] sm:text-[2rem] md:text-[2.25rem] font-[400] tracking-[-0.03em] leading-[1.12] ${isDark ? 'text-white' : 'text-black'}`}>
                Translates data into action to empower marketers like never before.
              </h2>

              <div className={`flex flex-col gap-5 text-[0.95rem] sm:text-[1.05rem] ${isDark ? 'text-gray-300' : 'text-[#222222]'} font-light leading-[1.6] mt-6 sm:mt-8`}>
                <p>
                  For the fierce and frazzled digital retail marketer, Parasail offers a way to elevate the customers' experience by providing solutions that help marketers see those customers as individuals, understanding their unique behaviors, intentions, and needs. Motto was hired for a bold rebrand that redefines how brands connect, create, and convert.
                </p>
                <p>
                  We designed a brand where every marketing interaction brings brands closer to their audiences, elevating the customer experience.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
