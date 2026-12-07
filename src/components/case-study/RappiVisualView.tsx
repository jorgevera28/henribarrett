import React from 'react';
import { AppView } from '../../types';

interface RappiVisualViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

export const RappiVisualView: React.FC<RappiVisualViewProps> = ({ 
  theme = "light"
}) => {
  const isDark = theme === "dark";

  return (
    <div className={`w-full transition-colors duration-500 ${isDark ? "bg-[#0a0a0a] text-[#F3F4F6]" : "bg-[#f2f2f2] text-[#111111]"} pb-20 sm:pb-28`}>
      
      {/* 1. MAIN EDITORIAL PROJECT OVERVIEW (01) */}
      <section className="w-full px-6 sm:px-10 md:px-14 lg:px-20 pt-24 sm:pt-32 pb-16 sm:pb-20 max-w-[1700px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] lg:grid-cols-[180px_1fr] gap-8 md:gap-14 lg:gap-20">
          
          {/* Left Column: (01) Project Overview */}
          <div className={`text-sm sm:text-[0.95rem] font-normal leading-[1.35] ${isDark ? 'text-white/85' : 'text-black/90'} select-none`}>
            <span>(01)</span>
            <div className="mt-8 sm:mt-10">
              Project<br />
              Overview
            </div>
          </div>
          
          {/* Right Column: Title, Narrative and Details */}
          <div className="flex flex-col">
            
            {/* Main Headline */}
            <h1 className={`text-[2.25rem] sm:text-[3rem] md:text-[3.75rem] lg:text-[4.25rem] font-[400] md:font-[350] tracking-[-0.03em] leading-[1.07] ${isDark ? 'text-white' : 'text-black'} max-w-[1250px]`}>
              Rappi asked us to think in an event concept for the Turbo Fresh platform launch, the event was an activation with a spinning class that revealed “The Secret Routine” of the brand's delivery riders.
            </h1>
            
            {/* Editorial Paragraphs */}
            <div className={`flex flex-col gap-6 text-[1.05rem] sm:text-[1.15rem] ${isDark ? 'text-gray-300' : 'text-[#222222]'} font-light leading-[1.6] max-w-[840px] mt-10 sm:mt-14`}>
              <p>
                We were involved in the whole project from concept, key visual, kits and production.
              </p>
              <p>
                For the “Secret Routine” at the launch of Rappi's Turbo Fresh platform, we developed the key visual and the whole concept around a loose and dynamic illustrations style that somehow represented the speed of the service to arrive in 10 minutes . The illustrations were animated and used to integrate them into the venue's stage, to ensure a seamless and immersive experience for the participants.
              </p>
            </div>
            
            {/* (DETAILS) Table with Clean Horizontal Dividers */}
            <div className="flex flex-col text-[0.95rem] sm:text-[1.05rem] max-w-[840px] mt-12 sm:mt-16">
              
              <div className={`py-3.5 border-b ${isDark ? 'border-white/20 text-white/90' : 'border-black/25 text-black'} font-medium tracking-wide`}>
                <span>(DETAILS)</span>
              </div>
              
              <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${isDark ? 'border-white/20' : 'border-black/25'}`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333]'}>Type</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Brand</span>
              </div>
              
              <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${isDark ? 'border-white/20' : 'border-black/25'}`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333]'}>Year</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>2021</span>
              </div>
              
              <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${isDark ? 'border-white/20' : 'border-black/25'}`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333]'}>Country</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Perú</span>
              </div>
              
              <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${isDark ? 'border-white/20' : 'border-black/25'}`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333]'}>Sources</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'} text-right`}>Production, Event</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 2. SHOWCASE GRID MODULES */}
      <div className="w-full flex flex-col gap-3 sm:gap-4 px-3 sm:px-6 md:px-8 max-w-[1920px] mx-auto">

        {/* MODULE 1: Full-width Hero Cyclist POV Illustration */}
        <section className="w-full overflow-hidden bg-[#EDF4FC] aspect-[1858/1035]">
          <img
            src="/images/rappi_mod_01_cyclist_hero.webp"
            alt="Rappi Turbo-Fresh Cyclist Handlebars Illustration"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 2: 2-Column Grid (Printed Flyer Mockup & Athlete Holding Clipboard) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full">
          <div className="w-full overflow-hidden bg-[#D9D9DB] aspect-[916/1282]">
            <img
              src="/images/rappi_mod_02a_flyer.webp"
              alt="The Secret Routine Turbo-Fresh + Síclo Printed Invitation Mockup"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#FF5E45] aspect-[916/1282]">
            <img
              src="/images/rappi_mod_02b_clipboard.webp"
              alt="Athlete holding The Secret Routine clipboard with fresh fruits"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* MODULE 3: Full-width 3D Isometric Architectural Cutaway of Spinning Studio */}
        <section className="w-full overflow-hidden bg-[#FF553E] aspect-[1858/1464]">
          <img
            src="/images/rappi_mod_03_3d_studio.webp"
            alt="3D Isometric Architectural Render of Rappi Spinning Class Space"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 4: Editorial Narrative Block: (02) Branding Experience */}
        <section className="w-full px-4 sm:px-10 md:px-14 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] lg:grid-cols-[38%_1fr] gap-8 md:gap-12 items-start max-w-[1680px] mx-auto">
            
            {/* Left Column: (02) Branding Experience */}
            <div className={`text-[13px] sm:text-[14px] font-normal leading-[1.35] ${isDark ? 'text-white/85' : 'text-black/90'} select-none`}>
              <span>(02)</span>
              <div className="mt-6 sm:mt-8">
                Branding<br />
                Experience
              </div>
            </div>

            {/* Right Column: Title & Paragraphs */}
            <div className="flex flex-col max-w-[780px]">
              <h2 className={`text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem] font-[400] tracking-[-0.03em] leading-[1.1] ${isDark ? 'text-white' : 'text-black'}`}>
                Translates data into action to empower marketers like never before.
              </h2>

              <div className={`flex flex-col gap-5 text-[0.95rem] sm:text-[1.0625rem] ${isDark ? 'text-gray-300' : 'text-[#222222]'} font-light leading-[1.6] mt-8 sm:mt-10`}>
                <p>
                  For the fierce and frazzled digital retail marketer, Parasail offers a way to elevate the customers' experience by providing solutions that help marketers see those customers as individuals, understanding their unique behaviors, intentions, and needs. Motto was hired for a bold rebrand that redefines how brands connect, create, and convert.
                </p>
                <p>
                  We designed a brand where every marketing interaction brings brands closer to their audiences, elevating the customer experience.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* MODULE 5: Full-width Dark Spinning Studio with Triple LED Screen Wall */}
        <section className="w-full overflow-hidden bg-black aspect-[1858/983]">
          <img
            src="/images/rappi_mod_04_led_studio.webp"
            alt="Dark Spinning Studio with Triple Panoramic LED Screens"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 6: 2-Column Grid (Fridge Recipe Clipboard & Green Neon Living Moss Wall) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full">
          <div className="w-full overflow-hidden bg-[#ededed] aspect-[916/1282]">
            <img
              src="/images/rappi_mod_05a_fridge.webp"
              alt="Recetario Turbo-Fresh clipboard and 10 min magnet on refrigerator"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#102414] aspect-[916/1282]">
            <img
              src="/images/rappi_mod_05b_neon_moss.webp"
              alt="Turbo-Fresh 10 Min Glowing Neon Sign on Living Foliage Wall"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* MODULE 7: Full-width Coral Container with 3 Instagram Story Frames */}
        <section className="w-full overflow-hidden bg-[#FF553E] aspect-[1858/1035]">
          <img
            src="/images/rappi_mod_06_stories_trio.webp"
            alt="Rappi Turbo-Fresh Instagram Stories Trio Showcase"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

      </div>

    </div>
  );
};
