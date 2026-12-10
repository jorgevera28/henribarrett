import React from 'react';
import { AppView } from '../../types';

interface HeinekenFestVisualViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

export const HeinekenFestVisualView: React.FC<HeinekenFestVisualViewProps> = ({ 
  theme = "light"
}) => {
  const isDark = theme === "dark";

  return (
    <div className={`w-full transition-colors duration-500 ${
      isDark ? "bg-[#0a0a0a] text-[#F3F4F6]" : "bg-[#f2f2f2] text-[#111111]"
    } pb-16 sm:pb-24`}>
      
      {/* =========================================================================
          1. MAIN EDITORIAL PROJECT OVERVIEW (01)
          ========================================================================= */}
      <section className="w-full px-6 sm:px-10 md:px-14 lg:px-20 pt-16 sm:pt-24 md:pt-32 pb-16 sm:pb-24 max-w-[1700px] mx-auto">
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
            
            {/* Titular Principal */}
            <h1 className={`text-[2.25rem] sm:text-[3rem] md:text-[3.75rem] lg:text-[4.35rem] font-[400] md:font-[350] tracking-[-0.03em] leading-[1.08] ${
              isDark ? 'text-white' : 'text-black'
            } max-w-[1280px]`}>
              Heineken, a primary sponsor of the UEFA Champions League, sought our assistance for their monumental event in Peru, the Heineken Fest.
            </h1>
            
            {/* Párrafos Editoriales */}
            <div className={`flex flex-col gap-6 sm:gap-7 text-[1.05rem] sm:text-[1.15rem] md:text-[1.2rem] ${
              isDark ? 'text-gray-300' : 'text-[#222222]'
            } font-light leading-[1.65] max-w-[960px] mt-10 sm:mt-14`}>
              <p>
                This gathering revolved around the Champions League final, and it was packed with exhilaration, memorable moments, and Heineken's unique touch.
              </p>
              <p>
                Despite the hurdles from conception to execution, our team efficiently handled market research, comprehensive planning (from logistics to marketing), and presented engaging activities, such as games, contests, music performances, and food options. We also secured partnerships and sponsorships with local businesses, which helped increase exposure, drive attendance, and generate additional revenue.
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
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Event</span>
              </div>
              
              <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${
                isDark ? 'border-white/20' : 'border-black/25'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333]'}>Year</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>2024</span>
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
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'} text-right`}>Production, Event</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          2. SHOWCASE GRID MODULES (Exact replication of SG_showcase_grid_modules_visual_view)
          ========================================================================= */}
      <div className="w-full flex flex-col gap-3 sm:gap-5 px-3 sm:px-6 md:px-7 max-w-[1920px] mx-auto">
        
        {/* MODULE 1: 2-Column Grid (Influencer Kit + Floating Heineken Bottle 3D Swirl) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 w-full">
          <div className="w-full overflow-hidden aspect-[920/1286] bg-[#EBECEE]">
            <img 
              src="/images/heineken_rd_01_open_kit.webp" 
              alt="Heineken Fest open influencer packaging kit with stadium diorama and VIP pass"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full overflow-hidden aspect-[920/1286] bg-[#00822B]">
            <img 
              src="/images/heineken_mod_01b_floating_bottle.webp" 
              alt="Floating Heineken bottle with glowing green 3D spiral ribbon"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* MODULE 2: Full-Width Architectural Venue Blueprint Sketch */}
        <section className="w-full overflow-hidden aspect-[1863/1039] bg-[#E9E5DD]">
          <img 
            src="/images/heineken_mod_02_sketch_drafting.webp" 
            alt="Designer hands sketching stadium venue layout and stages on technical grid plan"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 3: Full-Width Giant Red Star on Green Shipping Container Wall */}
        <section className="w-full overflow-hidden aspect-[1863/1321] bg-[#00822B]">
          <img 
            src="/images/heineken_mod_03_red_star_wall.webp" 
            alt="Heineken giant red star installation on green corrugated steel container"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 4: Editorial Narrative Section (02 Brand Experience) */}
        <section className="w-full px-3 sm:px-8 md:px-12 lg:px-16 py-20 sm:py-28 md:py-32 max-w-[1760px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.38fr] gap-10 md:gap-12 lg:gap-16">
            
            {/* Columna Izquierda: (02) Brand Experience */}
            <div className={`text-sm sm:text-[0.95rem] font-normal leading-[1.35] ${
              isDark ? 'text-white/85' : 'text-black/90'
            } select-none`}>
              <span>(02)</span>
              <div className="mt-10 sm:mt-14">
                Brand<br />
                Experience
              </div>
            </div>
            
            {/* Columna Derecha: Título y Párrafos */}
            <div className="flex flex-col max-w-[740px]">
              <h2 className={`text-[2.1rem] sm:text-[2.85rem] md:text-[3.35rem] lg:text-[3.9rem] font-[400] md:font-[350] tracking-[-0.03em] leading-[1.08] ${
                isDark ? 'text-white' : 'text-black'
              }`}>
                Elevating the guest experience
              </h2>

              <div className={`flex flex-col gap-6 sm:gap-7 text-[1rem] sm:text-[1.08rem] md:text-[1.15rem] ${
                isDark ? 'text-gray-300' : 'text-[#222222]'
              } font-light leading-[1.6] mt-10 sm:mt-12`}>
                <p>
                  We aimed to enhance the guest experience by creating customed influencer kits for special guests and brand friends. Our kits were designed to reflect the event's stadium theme, with a packaging design that showcased a bottle of Heineken as the central element and illustrations of the fans unique characteristics on the stands. These illustrations were later animated to use as part of the event visuals. In addition to the visually appealing packaging, the kits included a super premium VIP pass made in engraved aluminium, an invitation card and brand merchandise.
                </p>
                <p>
                  This combination of practical and aesthetic elements created a memorable and valuable experience for the guests, while also increasing brand awareness and engagement on social media. In short, the Heineken Fest influencer kit was the key to a knockout event! By combining a fun concept, engaging visuals, and practical elements, we created a kit that made the guests feel like VIPs and helped the brand shine bright on social media.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* MODULE 5: 2-Column Grid of Fan Illustrations (Hala Madrid & Liverpool FC) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 w-full">
          <div className="w-full overflow-hidden aspect-[920/776] bg-[#001F5B]">
            <img 
              src="/images/heineken_fans_madrid.webp" 
              alt="Hala Madrid fans celebrating banner illustration"
              className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.01]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full overflow-hidden aspect-[920/776] bg-[#C8102E]">
            <img 
              src="/images/heineken_fans_liverpool.webp" 
              alt="Liverpool FC fans celebrating banner illustration"
              className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.01]"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* MODULE 6: Full-Width UEFA Champions League Ball & Heineken Bottle */}
        <section className="w-full overflow-hidden aspect-[1851/1039] bg-[#004A20]">
          <img 
            src="/images/heineken_mod_06_ucl_ball.webp" 
            alt="Official UEFA Champions League match ball on green pedestal beside Heineken bottle"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 7: Full-Width 3D Stadium Entrance Player Tunnel Perspective */}
        <section className="w-full overflow-hidden aspect-[1863/1039] bg-[#000e1f]">
          <img 
            src="/images/heineken_mod_07_tunnel_perspective.webp" 
            alt="Stadium player entrance tunnel with curved LED screens of Liverpool FC and Real Madrid fans"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 8: 2-Column Grid of Sculpted Player Busts */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 w-full">
          <div className="w-full overflow-hidden aspect-[920/778] bg-[#101416]">
            <img 
              src="/images/heineken_mod_08a_statue_madrid.webp" 
              alt="Sculpted marble-textured bust of football legend in white jersey"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full overflow-hidden aspect-[920/778] bg-[#161210]">
            <img 
              src="/images/heineken_mod_08b_statue_liverpool.webp" 
              alt="Sculpted bust of football player celebrating in red jersey"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* MODULE 9: Full-Width Outdoor Heineken Fest Stage & Event Grounds */}
        <section className="w-full overflow-hidden aspect-[1863/1039] bg-[#EBECEE]">
          <img 
            src="/images/heineken_mod_09_festival_stage.webp" 
            alt="Outdoor Heineken Fest stage in Peru with Champions League banners and lawn seating"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
            referrerPolicy="no-referrer"
          />
        </section>

      </div>

    </div>
  );
};
