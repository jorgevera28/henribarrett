import React from 'react';
import { AppView } from '../../types';

interface YummyVisualViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

export const YummyVisualView: React.FC<YummyVisualViewProps> = ({ 
  theme = "light"
}) => {
  const isDark = theme === "dark";

  return (
    <div className={`w-full transition-colors duration-500 ${
      isDark ? "bg-[#0a0a0a] text-[#F3F4F6]" : "bg-[#ECECEE] text-[#111111]"
    } pb-20 sm:pb-28`}>
      
      {/* =========================================================================
          1. MAIN EDITORIAL PROJECT OVERVIEW (01)
          ========================================================================= */}
      <section className="w-full px-6 sm:px-10 md:px-14 lg:px-20 pt-24 sm:pt-32 pb-16 sm:pb-20 max-w-[1700px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] lg:grid-cols-[180px_1fr] gap-8 md:gap-14 lg:gap-20">
          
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
            <h1 className={`text-[2.25rem] sm:text-[3rem] md:text-[3.75rem] lg:text-[4.25rem] font-[400] md:font-[350] tracking-[-0.03em] leading-[1.07] ${
              isDark ? 'text-white' : 'text-black'
            } max-w-[1250px]`}>
              Yummy aimed to transform into a super app and sought our assistance to rejuvenate their brand image.
            </h1>
            
            {/* Párrafos Editoriales */}
            <div className={`flex flex-col gap-6 text-[1.05rem] sm:text-[1.15rem] ${
              isDark ? 'text-gray-300' : 'text-[#222222]'
            } font-light leading-[1.6] max-w-[840px] mt-10 sm:mt-14`}>
              <p>
                Their vision was to highlight their services in an energetic and contemporary manner. Yummy aimed to transform into a super app and sought our assistance to rejuvenate their brand image. Their vision was to highlight their services in an energetic and contemporary manner.
              </p>
              <p>
                To capture the essence of the brand, we linked its qualities to the sound “mmmmm,” representing thought, longing, and fulfillment. This led to the creation of the tagline “We think of everything”. Drawing inspiration from street signs and thought bubbles, we devised a visual scheme that mirrored the quickness of delivery drivers and users' desires. Incorporating lively colors, icons, and elements of movement, we established a consistent, bright, and bold brand style.
              </p>
            </div>
            
            {/* Tabla (DETAILS) con separadores limpios */}
            <div className="flex flex-col text-[0.95rem] sm:text-[1.05rem] max-w-[840px] mt-12 sm:mt-16">
              
              <div className={`py-3.5 border-b ${
                isDark ? 'border-white/20 text-white/90' : 'border-black/25 text-black'
              } font-medium tracking-wide`}>
                <span>(DETAILS)</span>
              </div>
              
              <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${
                isDark ? 'border-white/20' : 'border-black/25'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333]'}>Type</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Rebrand</span>
              </div>
              
              <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${
                isDark ? 'border-white/20' : 'border-black/25'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333]'}>Year</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>2023</span>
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
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'} text-right`}>Social Media, Graphic Design</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          2. SHOWCASE GRID MODULES
          ========================================================================= */}
      <div className="w-full flex flex-col gap-3 sm:gap-4 px-3 sm:px-6 md:px-8 max-w-[1920px] mx-auto">
        
        {/* MODULE 1: Full-width Friends Dining Scene */}
        <section className="w-full overflow-hidden bg-[#E8E4DD] aspect-[1858/1186]">
          <img 
            src="/images/yummy_mod_01_dining.webp" 
            alt="Friends enjoying Yummy delivery meal at dining table"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 2: Full-width Pattern Strip 1 */}
        <section className="w-full overflow-hidden bg-[#582C83] aspect-[1858/409]">
          <img 
            src="/images/yummy_mod_02_patterns_1.webp" 
            alt="Yummy dynamic brand geometric pattern compositions"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 3: Full-width Iconography Grid on Lavender */}
        <section className="w-full overflow-hidden bg-[#D4C8EB] aspect-[1858/1035]">
          <img 
            src="/images/yummy_mod_03_icons.webp" 
            alt="Yummy playful food and delivery category iconography grid"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 4: Full-width Pattern Strip 2 */}
        <section className="w-full overflow-hidden bg-[#E83B25] aspect-[1858/409]">
          <img 
            src="/images/yummy_mod_04_patterns_2.webp" 
            alt="Yummy secondary vibrant brand pattern system"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 5: Full-width Three Phones Mockup */}
        <section className="w-full overflow-hidden bg-[#D6D4D0] aspect-[1858/1035]">
          <img 
            src="/images/yummy_mod_05_phones.webp" 
            alt="Yummy three pastel mobile interface frames"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 6: 2-Column Grid (Guy Eating Burger + Phone Mockup on Spaghetti) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full">
          <div className="w-full overflow-hidden aspect-[916/1282] bg-[#E9E5DD]">
            <img 
              src="/images/yummy_mod_06a_burger.webp" 
              alt="Man joyfully eating gourmet sandwich"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full overflow-hidden aspect-[916/1282] bg-[#E9E5DD]">
            <img 
              src="/images/yummy_mod_06b_spaghetti_phone.webp" 
              alt="Phone mockup over spaghetti with woman enjoying pasta"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* MODULE 7: Editorial Narrative Block: (02) Brand Experience */}
        <section className="w-full px-4 sm:px-10 md:px-14 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] lg:grid-cols-[38%_1fr] gap-8 md:gap-12 items-start max-w-[1680px] mx-auto">
            
            {/* Left: (02) Brand Experience */}
            <div className={`text-[13px] sm:text-[14px] font-normal leading-[1.35] ${
              isDark ? 'text-white/85' : 'text-black/90'
            } select-none`}>
              <span>(02)</span>
              <div className="mt-6 sm:mt-8">
                Brand<br />
                Experience
              </div>
            </div>

            {/* Right: Headline & Narrative */}
            <div className="flex flex-col max-w-[780px]">
              <h2 className={`text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem] font-[400] tracking-[-0.03em] leading-[1.1] ${
                isDark ? 'text-white' : 'text-black'
              }`}>
                The result was a brand that was both dynamic and adaptable, with infinite configurations that kept it attractive and engaging for all users
              </h2>

              <div className={`flex flex-col gap-5 text-[0.95rem] sm:text-[1.0625rem] ${
                isDark ? 'text-gray-300' : 'text-[#222222]'
              } font-light leading-[1.6] mt-8 sm:mt-10`}>
                <p>
                  Yummy was designed with dynamism and flexibility in mind, making it a brand that put everything at your fingertips.
                </p>
                <p>
                  In conclusion, Yummy is a brand that embodied the values of thinking, desire, and satisfaction in a unique and engaging way. The refreshed brand image helped Yummy become a super app that offered a fun and exciting experience to its users.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* MODULE 8: Full-Width Subway Station Billboard Mosaic */}
        <section className="w-full overflow-hidden bg-[#1A1A1A] aspect-[1858/1035]">
          <img 
            src="/images/yummy_mod_07_subway_billboard.webp" 
            alt="Subway station advertising wall mural with Yummy campaign posters"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 9: Full-Width Bus Stop Shelter Posters */}
        <section className="w-full overflow-hidden bg-[#E9E5DD] aspect-[1858/1035]">
          <img 
            src="/images/yummy_mod_08_bus_shelter.webp" 
            alt="Urban bus stop shelter with Yummy brand advertising displays"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* MODULE 10: 2-Column Grid (Green Tote Bag + Courier Bike) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full">
          <div className="w-full overflow-hidden aspect-[916/1282] bg-[#E9E5DD]">
            <img 
              src="/images/yummy_mod_09a_tote_bag.webp" 
              alt="Person holding green Yummy tote bag in sunlight"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full overflow-hidden aspect-[916/1282] bg-[#E9E5DD]">
            <img 
              src="/images/yummy_mod_09b_courier_bike.webp" 
              alt="Delivery cyclist with green Yummy backpack riding on bridge"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* MODULE 11: Full-Width Peruvian Ceviche Feast Overhead View */}
        <section className="w-full overflow-hidden bg-[#E9E5DD] aspect-[1858/1035]">
          <img 
            src="/images/yummy_mod_10_ceviche.webp" 
            alt="Overhead flat-lay view of Peruvian ceviche feast with choclo and sweet potato"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

      </div>

    </div>
  );
};
