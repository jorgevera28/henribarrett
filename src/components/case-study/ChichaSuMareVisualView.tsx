import React from 'react';
import { AppView } from '../../types';

interface ChichaSuMareVisualViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

export const ChichaSuMareVisualView: React.FC<ChichaSuMareVisualViewProps> = ({ 
  theme = "light"
}) => {
  const isDark = theme === "dark";

  return (
    <div className={`w-full transition-colors duration-500 ${
      isDark ? "bg-[#0a0a0a] text-[#F3F4F6]" : "bg-[#f2f2f2] text-[#111111]"
    } pb-24`}>
      
      {/* =========================================================================
          1. MAIN EDITORIAL PROJECT OVERVIEW (01)
          ========================================================================= */}
      <section className="w-full px-6 sm:px-10 md:px-14 lg:px-20 pt-20 sm:pt-28 md:pt-36 pb-16 sm:pb-24 max-w-[1700px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] lg:grid-cols-[200px_1fr] xl:grid-cols-[240px_1fr] gap-8 md:gap-14 lg:gap-20">
          
          {/* Columna Izquierda: (01) Project Overview */}
          <div className={`text-sm sm:text-[0.95rem] font-normal leading-[1.35] ${
            isDark ? 'text-white/85' : 'text-black/90'
          } select-none`}>
            <span>(01)</span>
            <div className="mt-8 sm:mt-10">
              Project<br />
              Overview
            </div>
          </div>
          
          {/* Columna Derecha: Título, Narrativa Editorial y Tabla de Detalles */}
          <div className="flex flex-col">
            
            {/* Titular Principal Exacto */}
            <h1 className={`text-[2.5rem] sm:text-[3.25rem] md:text-[4rem] lg:text-[4.75rem] font-[350] tracking-[-0.03em] leading-[1.06] ${
              isDark ? 'text-white' : 'text-black'
            } max-w-[1100px]`}>
              Bringing Chicha culture into a new generation
            </h1>
            
            {/* Párrafos Editoriales Exactos */}
            <div className={`flex flex-col gap-6 sm:gap-7 text-[1.05rem] sm:text-[1.15rem] md:text-[1.22rem] ${
              isDark ? 'text-gray-300' : 'text-[#1e1e1e]'
            } font-light leading-[1.62] max-w-[940px] mt-10 sm:mt-14`}>
              <p>
                Chicha Su Mare is a Peruvian music festival created to bring Chicha culture closer to new audiences, celebrating its roots while giving it a contemporary voice. Born from the fusion of Andean, Amazonian, and urban influences, Chicha represents more than music — it is an expression of cultural identity, resilience, and collective energy. The festival embraces this heritage, transforming its vibrant spirit into an experience that connects tradition with new generations.
              </p>
              <p>
                The visual identity reinterprets traditional Chicha graphics through bold typography, vibrant color contrasts, expressive illustrations, and a dynamic modular system. Inspired by the cultural fusion behind the genre, the graphic language incorporates Andean and Shipibo-inspired patterns, symbolic characters, and playful motion. At its core, the Chicha Gene represents the rhythm that connects individuals through music and shared experiences, creating a flexible identity that celebrates Chicha's past while projecting its energy into the future.
              </p>
            </div>
            
            {/* Tabla (DETAILS) con separadores limpios */}
            <div className="flex flex-col text-[0.95rem] sm:text-[1.05rem] max-w-[840px] mt-14 sm:mt-20">
              
              <div className={`pb-4 border-b ${
                isDark ? 'border-white/20 text-white/90' : 'border-black/25 text-black'
              } font-medium tracking-wide`}>
                <span>(DETAILS)</span>
              </div>
              
              <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${
                isDark ? 'border-white/20' : 'border-black/25'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333]'}>Type</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Music Festival Identity</span>
              </div>
              
              <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${
                isDark ? 'border-white/20' : 'border-black/25'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333]'}>Year</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>2025</span>
              </div>
              
              <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${
                isDark ? 'border-white/20' : 'border-black/25'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333]'}>Country</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Perú</span>
              </div>
              
              <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${
                isDark ? 'border-white/20' : 'border-black/25'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333]'}>Sources</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'} text-right leading-snug`}>
                  Branding, Graphic Design,<br className="hidden sm:inline" /> Illustration & Motion Design
                </span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          2. SHOWCASE GRID MODULES (Exact replication of SG_ChicaSumare_body_9072db8c.png)
          ========================================================================= */}
      <div className="w-full flex flex-col gap-4 sm:gap-5 px-4 sm:px-7 max-w-[1920px] mx-auto">
        
        {/* MODULE 1: Full-width Chicha Su Mare Brand Logo over Gradient */}
        <section className="w-full overflow-hidden bg-gradient-to-b from-[#FB91B3] via-[#A97FF6] to-[#76ACFB]">
          <img 
            src="/images/chicha_mod_01_logo_banner.webp" 
            alt="Chicha Su Mare - Official Logotype over Neon Gradient" 
            className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.008]"
            loading="lazy"
          />
        </section>

        {/* MODULE 2: Full-width Trio of Festival Posters */}
        <section className="w-full overflow-hidden bg-[#111]">
          <img 
            src="/images/chicha_mod_02_posters_trio.webp" 
            alt="Chicha Su Mare - Music Festival Posters Lineup and Artwork" 
            className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.008]"
            loading="lazy"
          />
        </section>

        {/* MODULE 3: 2-Column Grid (Dark Brand Grid Construction + Instagram Mobile Mockup) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 w-full">
          <div className="w-full overflow-hidden bg-[#131313]">
            <img 
              src="/images/chicha_mod_03a_grid_logo.webp" 
              alt="Chicha Su Mare Logotype Grid and Geometric Proportions" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
              loading="lazy"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#38BEFD]">
            <img 
              src="/images/chicha_mod_03b_instagram_phone.webp" 
              alt="Festival Chicha Su Mare Official Instagram Profile Mockup" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
              loading="lazy"
            />
          </div>
        </section>

        {/* MODULE 4: Full-width Instagram Feed Collage */}
        <section className="w-full overflow-hidden rounded-[10px] sm:rounded-[14px] bg-black">
          <img 
            src="/images/chicha_mod_04_social_grid.webp" 
            alt="Chicha Su Mare Social Media Campaign Posts - Armonía 10, Los Mirlos, Hermanos Yaipén" 
            className="w-full h-auto block object-cover scale-[1.004] transition-transform duration-700 hover:scale-[1.012]"
            loading="lazy"
          />
        </section>

        {/* MODULE 5: Full-width Instagram Stories & Reels Carousel */}
        <section className="w-full overflow-hidden rounded-[10px] sm:rounded-[14px] bg-[#0B0B0B]">
          <img 
            src="/images/chicha_mod_05_stories_showcase.webp" 
            alt="Chicha Su Mare Vertical Instagram Stories Lineup Cards" 
            className="w-full h-auto block object-cover scale-[1.004] transition-transform duration-700 hover:scale-[1.012]"
            loading="lazy"
          />
        </section>

        {/* MODULE 6: Full-width Chromatic Palette & Typography Board ("DEGRADE CHICHA") */}
        <section className="w-full overflow-hidden rounded-[10px] sm:rounded-[14px] bg-[#FFFF00]">
          <img 
            src="/images/chicha_mod_06_color_typography.webp" 
            alt="Chicha Su Mare Color System (#FFFF00, #FB55F0, #37BFFD) and Typography" 
            className="w-full h-auto block object-cover scale-[1.004] transition-transform duration-700 hover:scale-[1.012]"
            loading="lazy"
          />
        </section>

        {/* MODULE 7: 2-Column Grid (Beverage Can Mockup + Cyan Tote Bag Merchandise) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 w-full">
          <div className="w-full overflow-hidden bg-[#ECECEC]">
            <img 
              src="/images/chicha_mod_07a_can_mockup.webp" 
              alt="Chicha Su Mare Tengo Sed de la Peligrosa Beverage Can Packaging" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
              loading="lazy"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#D5D5D5]">
            <img 
              src="/images/chicha_mod_07b_tote_bag.webp" 
              alt="Chicha Su Mare Emocionado Hasta la Chicha Su Mare Tote Bag Merch" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
              loading="lazy"
            />
          </div>
        </section>

        {/* MODULE 8: Full-width Geometric Chicha Pixel Pattern */}
        <section className="w-full overflow-hidden bg-[#FF93CB]">
          <img 
            src="/images/chicha_mod_08_pattern.webp" 
            alt="Andean and Shipibo Inspired Chicha Su Mare Geometric Pattern" 
            className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.008]"
            loading="lazy"
          />
        </section>

      </div>

      {/* =========================================================================
          3. EDITORIAL NARRATIVE SECTION: (02) BRAND EXPERIENCE
          ========================================================================= */}
      <section className="w-full px-6 sm:px-10 md:px-14 lg:px-20 py-20 sm:py-28 md:py-36 max-w-[1700px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] lg:grid-cols-[200px_1fr] xl:grid-cols-[240px_1fr] gap-8 md:gap-14 lg:gap-20">
          
          {/* Columna Izquierda: (02) Brand Experience */}
          <div className={`text-sm sm:text-[0.95rem] font-normal leading-[1.35] ${
            isDark ? 'text-white/85' : 'text-black/90'
          } select-none`}>
            <span>(02)</span>
            <div className="mt-8 sm:mt-10">
              Brand<br />
              Experience
            </div>
          </div>
          
          {/* Columna Derecha: Título y Párrafos Exactos de la Maquetación */}
          <div className="flex flex-col">
            <h2 className={`text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[4rem] font-[350] tracking-[-0.03em] leading-[1.08] ${
              isDark ? 'text-white' : 'text-black'
            } max-w-[1150px]`}>
              Inspired by the vibrant spirit of Chicha, the visual identity combines bold typography, expressive illustrations, and cultural influences to create a dynamic graphic language.
            </h2>

            <div className={`flex flex-col gap-6 sm:gap-7 text-[1.05rem] sm:text-[1.15rem] md:text-[1.22rem] ${
              isDark ? 'text-gray-300' : 'text-[#1e1e1e]'
            } font-light leading-[1.62] max-w-[940px] mt-10 sm:mt-14`}>
              <p>
                It's more than music; it's celebrating culture through visual expression.
              </p>
              <p>
                The identity brings together vibrant colors, symbolic elements, and playful compositions inspired by Peru's rich cultural heritage. Through a flexible graphic system, Chicha Su Mare transforms the energy of music into a visual experience that connects tradition, creativity, and new generations.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          4. SHOWCASE GRID MODULES PART 2 (PHRASE, STAGE, WRISTBANDS, FLAGS & WALLS)
          ========================================================================= */}
      <div className="w-full flex flex-col gap-4 sm:gap-5 px-4 sm:px-7 max-w-[1920px] mx-auto">

        {/* MODULE 9: Full-width Typography Lyric Artwork ("TENDRÍA QUE LLORAR POR TI Y ME RÍO como un loco") */}
        <section className="w-full overflow-hidden rounded-[10px] sm:rounded-[14px] bg-[#66D1D2]">
          <img 
            src="/images/chicha_mod_09_phrase_ring.webp" 
            alt="Chicha Su Mare Lyric Typography - Tendría Que Llorar Por Ti y Me Río Como Un Loco" 
            className="w-full h-auto block object-cover scale-[1.004] transition-transform duration-700 hover:scale-[1.012]"
            loading="lazy"
          />
        </section>

        {/* MODULE 10: Full-width 3D Festival Main Stage Scenography */}
        <section className="w-full overflow-hidden rounded-[10px] sm:rounded-[14px] bg-black">
          <img 
            src="/images/chicha_mod_10_festival_stage.webp" 
            alt="Chicha Su Mare Festival Stage Design and LED Visuals" 
            className="w-full h-auto block object-cover scale-[1.004] transition-transform duration-700 hover:scale-[1.012]"
            loading="lazy"
          />
        </section>

        {/* MODULE 11: Full-width Festival Admission Wristbands */}
        <section className="w-full overflow-hidden rounded-[10px] sm:rounded-[14px] bg-[#F5F5F5]">
          <img 
            src="/images/chicha_mod_11_wristbands.webp" 
            alt="Chicha Su Mare Festival Wristbands and Passes" 
            className="w-full h-auto block object-cover scale-[1.004] transition-transform duration-700 hover:scale-[1.012]"
            loading="lazy"
          />
        </section>

        {/* MODULE 12: 2-Column Grid (Festival Vertical Flags + Concrete Wall Street Banners) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 w-full">
          <div className="w-full overflow-hidden bg-[#BBD1F0]">
            <img 
              src="/images/chicha_mod_12a_flags.webp" 
              alt="Chicha Su Mare Outdoor Festival Vertical Flags" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
              loading="lazy"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#C8C3BC]">
            <img 
              src="/images/chicha_mod_12b_wall_banners.webp" 
              alt="Chicha Su Mare Outdoor Wall Banners Display" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
              loading="lazy"
            />
          </div>
        </section>

      </div>

    </div>
  );
};
