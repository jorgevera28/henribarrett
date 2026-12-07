import React from 'react';
import { AppView } from '../../types';
import { MaskTextReveal } from '../MaskTextReveal';

interface YummyReadingViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

export const YummyReadingView: React.FC<YummyReadingViewProps> = ({ 
  theme = "light"
}) => {
  const isDark = theme === "dark";

  return (
    <div className={`w-full transition-colors duration-500 ${
      isDark ? "bg-[#0a0a0a] text-[#F3F4F6]" : "bg-[#ECECEE] text-[#111111]"
    } pb-20 sm:pb-28`}>
      
      {/* READING VIEW 2-COLUMN LAYOUT: NARROW 1-COLUMN STACK LEFT + STICKY EDITORIAL RIGHT */}
      <section className="w-full px-4 sm:px-6 md:px-10 max-w-[1920px] mx-auto pt-24 sm:pt-32">
        <div className="flex flex-col md:flex-row gap-10 lg:gap-16 xl:gap-24 items-start relative">
          
          {/* =========================================================================
              COLUMNA IZQUIERDA: Galería de 1 columna con todas las imágenes del caso
              ========================================================================= */}
          <div className="w-full md:w-[36%] lg:w-[34%] xl:w-[33%] flex flex-col gap-3 sm:gap-4 shrink-0">
            
            {/* 01. Friends Dining Table */}
            <div className="w-full overflow-hidden bg-[#E8E4DD]">
              <img 
                src="/images/yummy_mod_01_dining.webp" 
                alt="Friends enjoying Yummy delivery meal at dining table"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 02. Pattern Banner One */}
            <div className="w-full overflow-hidden bg-[#582C83]">
              <img 
                src="/images/yummy_mod_02_patterns_1.webp" 
                alt="Yummy dynamic brand geometric pattern compositions"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 03. Icon Grid on Lavender */}
            <div className="w-full overflow-hidden bg-[#D4C8EB]">
              <img 
                src="/images/yummy_mod_03_icons.webp" 
                alt="Yummy playful food and delivery category iconography grid"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 04. Pattern Banner Two */}
            <div className="w-full overflow-hidden bg-[#E83B25]">
              <img 
                src="/images/yummy_mod_04_patterns_2.webp" 
                alt="Yummy secondary vibrant brand pattern system"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 05. Three Phones Mockup */}
            <div className="w-full overflow-hidden bg-[#D6D4D0]">
              <img 
                src="/images/yummy_mod_05_phones.webp" 
                alt="Yummy three pastel mobile interface frames"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 06. Guy Eating Burger */}
            <div className="w-full overflow-hidden bg-[#E9E5DD]">
              <img 
                src="/images/yummy_mod_06a_burger.webp" 
                alt="Man joyfully eating gourmet sandwich"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 07. Phone Mockup on Spaghetti */}
            <div className="w-full overflow-hidden bg-[#E9E5DD]">
              <img 
                src="/images/yummy_mod_06b_spaghetti_phone.webp" 
                alt="Phone mockup over spaghetti with woman enjoying pasta"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 08. Subway Station Billboard Mural */}
            <div className="w-full overflow-hidden bg-[#1A1A1A]">
              <img 
                src="/images/yummy_mod_07_subway_billboard.webp" 
                alt="Subway station advertising wall mural with Yummy campaign posters"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 09. Bus Stop Shelter Displays */}
            <div className="w-full overflow-hidden bg-[#E9E5DD]">
              <img 
                src="/images/yummy_mod_08_bus_shelter.webp" 
                alt="Urban bus stop shelter with Yummy brand advertising displays"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 10. Green Tote Bag */}
            <div className="w-full overflow-hidden bg-[#E9E5DD]">
              <img 
                src="/images/yummy_mod_09a_tote_bag.webp" 
                alt="Person holding green Yummy tote bag in sunlight"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 11. Courier on Bike */}
            <div className="w-full overflow-hidden bg-[#E9E5DD]">
              <img 
                src="/images/yummy_mod_09b_courier_bike.webp" 
                alt="Delivery cyclist with green Yummy backpack riding on bridge"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 12. Peruvian Ceviche Feast */}
            <div className="w-full overflow-hidden bg-[#E9E5DD]">
              <img 
                src="/images/yummy_mod_10_ceviche.webp" 
                alt="Overhead flat-lay view of Peruvian ceviche feast"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>

          {/* =========================================================================
              COLUMNA DERECHA: Bloque de texto editorial (Sticky / Fijo al hacer scroll)
              ========================================================================= */}
          <div className="w-full md:w-[64%] lg:w-[66%] xl:w-[67%] md:sticky md:top-28 flex flex-col max-w-[780px] lg:pl-10 xl:pl-16">
            
            {/* ================= SECCIÓN (01) PROJECT OVERVIEW ================= */}
            <div className="flex flex-col">
              <div className={`text-[13px] sm:text-[14px] font-normal leading-tight ${
                isDark ? 'text-white/85' : 'text-black'
              } select-none mb-6 sm:mb-8`}>
                <p>(01)</p>
                <p className="mt-4">Project</p>
                <p>Overview</p>
              </div>
              
              <MaskTextReveal
                as="h1"
                className={`text-[1.75rem] sm:text-[2.15rem] md:text-[2.45rem] lg:text-[2.75rem] font-[400] tracking-[-0.03em] leading-[1.12] ${
                  isDark ? 'text-white' : 'text-black'
                }`}
                text="Yummy aimed to transform into a super app and sought our assistance to rejuvenate their brand image."
              />
              
              <div className={`flex flex-col gap-5 text-[0.95rem] sm:text-[1.05rem] ${
                isDark ? 'text-gray-300' : 'text-[#222222]'
              } font-light leading-[1.6] mt-8 sm:mt-10`}>
                <MaskTextReveal
                  as="p"
                  delay={0.14}
                  text="Their vision was to highlight their services in an energetic and contemporary manner. Yummy aimed to transform into a super app and sought our assistance to rejuvenate their brand image. Their vision was to highlight their services in an energetic and contemporary manner."
                />
                <MaskTextReveal
                  as="p"
                  delay={0.22}
                  text="To capture the essence of the brand, we linked its qualities to the sound “mmmmm,” representing thought, longing, and fulfillment. This led to the creation of the tagline “We think of everything”. Drawing inspiration from street signs and thought bubbles, we devised a visual scheme that mirrored the quickness of delivery drivers and users' desires. Incorporating lively colors, icons, and elements of movement, we established a consistent, bright, and bold brand style."
                />
              </div>
            </div>

            {/* ================= DETAILS TABLE ================= */}
            <div className="flex flex-col text-[0.875rem] sm:text-[0.95rem] mt-10 sm:mt-12">
              <div className={`pb-3 border-b ${
                isDark ? 'border-white/20 text-white/90' : 'border-black/25 text-black'
              } font-normal tracking-wide`}>
                <span>(DETAILS)</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Type</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Rebrand</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Year</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>2023</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Country</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Perú</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Sources</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'} text-right`}>Social Media, Graphic Design</span>
              </div>
            </div>

            {/* ================= SECCIÓN (02) BRANDING EXPERIENCES ================= */}
            <div className="flex flex-col mt-14 sm:mt-16 pb-8">
              <div className={`text-[13px] sm:text-[14px] font-normal leading-tight ${
                isDark ? 'text-white/85' : 'text-black'
              } select-none mb-6 sm:mb-8`}>
                <p>(02)</p>
                <p className="mt-4">Branding</p>
                <p>Experiences</p>
              </div>
              
              <h2 className={`text-[1.65rem] sm:text-[2rem] md:text-[2.25rem] font-[400] tracking-[-0.03em] leading-[1.12] ${
                isDark ? 'text-white' : 'text-black'
              }`}>
                The result was a brand that was both dynamic and adaptable, with infinite configurations that kept it attractive and engaging for all users
              </h2>
              
              <div className={`flex flex-col gap-5 text-[0.95rem] sm:text-[1.05rem] ${
                isDark ? 'text-gray-300' : 'text-[#222222]'
              } font-light leading-[1.6] mt-6 sm:mt-8`}>
                <p>
                  Yummy was designed with dynamism and flexibility in mind, making it a brand that put everything at your fingertips.
                </p>
                <p>
                  In conclusion, Yummy is a brand that embodied the values of thinking, desire, and satisfaction in a unique and engaging way. The refreshed brand image helped Yummy become a super app that offered a fun and exciting experience to its users.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
