import React from 'react';
import { AppView } from '../../types';
import { MaskTextReveal } from '../MaskTextReveal';

interface HeinekenFestReadingViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

export const HeinekenFestReadingView: React.FC<HeinekenFestReadingViewProps> = ({ 
  theme = "light"
}) => {
  const isDark = theme === "dark";

  return (
    <div className={`w-full transition-colors duration-500 ${
      isDark ? "bg-[#0a0a0a] text-[#F3F4F6]" : "bg-[#f2f2f2] text-[#111111]"
    } pb-24 sm:pb-32`}>
      
      {/* =========================================================================
          2-COLUMN SPLIT LAYOUT:
          Left: Gallery of 12 images scrolling naturally with the page
          Right: Sticky editorial text block staying fixed until all images pass
          (Exact replica of SG_showcase_body_reading_view)
          ========================================================================= */}
      <section className="w-full px-4 sm:px-6 md:px-8 pt-24 sm:pt-28 md:pt-32 max-w-[1920px] mx-auto">
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 lg:gap-24 xl:gap-36">
          
          {/* =========================================================================
              LEFT COLUMN: Full image stack (12 photos) scrolling vertically
              ========================================================================= */}
          <div className="w-full md:w-[36%] lg:w-[34%] xl:w-[32.5%] flex flex-col gap-4 sm:gap-5 lg:gap-6 shrink-0">
            
            {/* 1. Open influencer kit packaging box with miniature pitch diorama & VIP pass */}
            <div className="w-full overflow-hidden aspect-[612/815] bg-[#EBECEE]">
              <img 
                src="/images/heineken_rd_01_open_kit.webp" 
                alt="Heineken Fest open influencer packaging kit with stadium diorama and VIP pass"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 2. Floating cold Heineken bottle with glowing green 3D swirl ribbon */}
            <div className="w-full overflow-hidden aspect-[614/867] bg-[#00822B]">
              <img 
                src="/images/heineken_mod_01b_floating_bottle.webp" 
                alt="Floating Heineken bottle with glowing green 3D spiral ribbon"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 3. Blueprint drafting strip: Designer hands sketching venue layout & stages */}
            <div className="w-full overflow-hidden aspect-[614/300] bg-[#E9E5DD]">
              <img 
                src="/images/heineken_mod_02_sketch_drafting.webp" 
                alt="Designer hands sketching stadium layout on technical grid blueprint"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 4. Giant Heineken red star installation on green corrugated steel container wall */}
            <div className="w-full overflow-hidden aspect-[614/867] bg-[#00822B]">
              <img 
                src="/images/heineken_mod_03_red_star_wall.webp" 
                alt="Heineken giant red star on green corrugated container wall"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 5. Hala Madrid fan celebration illustration banner */}
            <div className="w-full overflow-hidden aspect-[612/298] bg-[#787878]">
              <img 
                src="/images/heineken_rd_05_fans_madrid.webp" 
                alt="Real Madrid fans cheering wildly with Hala Madrid banner"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 6. Liverpool FC fan celebration illustration banner */}
            <div className="w-full overflow-hidden aspect-[612/298] bg-[#787878]">
              <img 
                src="/images/heineken_rd_06_fans_liverpool.webp" 
                alt="Liverpool FC fans cheering with red banner"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 7. Hala Madrid fan celebration illustration close-up */}
            <div className="w-full overflow-hidden aspect-[612/437] bg-[#787878]">
              <img 
                src="/images/heineken_rd_07_fans_madrid_wide.webp" 
                alt="Hala Madrid animated fan stand illustration close-up"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 8. UEFA Champions League ball on pedestal with Heineken bottle */}
            <div className="w-full overflow-hidden aspect-[614/340] bg-[#004A20]">
              <img 
                src="/images/heineken_mod_06_ucl_ball.webp" 
                alt="UEFA Champions League star match ball on green pedestal beside Heineken bottle"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 9. Stadium entrance player tunnel with panoramic LED walls */}
            <div className="w-full overflow-hidden aspect-[614/404] bg-[#000E1F]">
              <img 
                src="/images/heineken_mod_07_tunnel_perspective.webp" 
                alt="Stadium player entrance tunnel with panoramic LED screens of cheering fans"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 10. Sculpted bust of triumphant football player hero */}
            <div className="w-full overflow-hidden aspect-[614/439] bg-[#101416]">
              <img 
                src="/images/heineken_mod_08a_statue_madrid.webp" 
                alt="Sculpted marble-textured bust of football legend in white jersey"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 11. Sculpted bust in celebration and prayer */}
            <div className="w-full overflow-hidden aspect-[614/439] bg-[#161210]">
              <img 
                src="/images/heineken_mod_08b_statue_liverpool.webp" 
                alt="Sculpted bust of football player celebrating in red jersey"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 12. Outdoor Heineken Fest festival stage and grounds in Peru */}
            <div className="w-full overflow-hidden aspect-[614/404] bg-[#EBECEE]">
              <img 
                src="/images/heineken_mod_09_festival_stage.webp" 
                alt="Outdoor Heineken Fest stage with trusses, green banners and picnic lawn in Peru"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>

          {/* =========================================================================
              RIGHT COLUMN: Sticky editorial block staying fixed until all images pass
              ========================================================================= */}
          <div className="flex-1 relative">
            <div className="md:sticky md:top-24 lg:top-28 flex flex-col pt-1 sm:pt-2 max-w-[860px] pb-12">
              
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
                  className={`text-[1.85rem] sm:text-[2.35rem] lg:text-[2.95rem] font-[400] md:font-[350] tracking-[-0.03em] leading-[1.08] ${
                    isDark ? 'text-white' : 'text-black'
                  } max-w-[820px]`}
                  text="Heineken, a primary sponsor of the UEFA Champions League, sought our assistance for their monumental event in Peru, the Heineken Fest."
                />
                
                <div className={`flex flex-col gap-5 sm:gap-6 text-[0.95rem] sm:text-[1.02rem] md:text-[1.06rem] ${
                  isDark ? 'text-gray-300' : 'text-[#222222]'
                } font-light leading-[1.58] max-w-[780px] mt-8 sm:mt-10`}>
                  <MaskTextReveal
                    as="p"
                    delay={0.16}
                    text="This gathering revolved around the Champions League final, and it was packed with exhilaration, memorable moments, and Heineken's unique touch."
                  />
                  <MaskTextReveal
                    as="p"
                    delay={0.24}
                    text="Despite the hurdles from conception to execution, our team efficiently handled market research, comprehensive planning (from logistics to marketing), and presented engaging activities, such as games, contests, music performances, and food options. We also secured partnerships and sponsorships with local businesses, which helped increase exposure, drive attendance, and generate additional revenue."
                  />
                </div>
              </div>

              {/* ================= (DETAILS) TABLE ================= */}
              <div className="flex flex-col text-[0.95rem] sm:text-[1rem] mt-10 sm:mt-12 max-w-[820px]">
                <div className={`py-3.5 border-b ${
                  isDark ? 'border-white/20 text-white/90' : 'border-black/25 text-black'
                } font-normal tracking-wide`}>
                  <span>(DETAILS)</span>
                </div>
                
                <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${
                  isDark ? 'border-white/20' : 'border-black/25'
                }`}>
                  <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Type</span>
                  <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Event</span>
                </div>
                
                <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${
                  isDark ? 'border-white/20' : 'border-black/25'
                }`}>
                  <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Year</span>
                  <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>2024</span>
                </div>
                
                <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${
                  isDark ? 'border-white/20' : 'border-black/25'
                }`}>
                  <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Country</span>
                  <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Perú</span>
                </div>
                
                <div className={`flex items-center justify-between py-4 sm:py-5 border-b ${
                  isDark ? 'border-white/20' : 'border-black/25'
                }`}>
                  <span className={isDark ? 'text-gray-400' : 'text-[#333333]'}>Sources</span>
                  <span className={`font-normal ${isDark ? 'text-white' : 'text-black'} text-right`}>Production, Event</span>
                </div>
              </div>

              {/* ================= SECCIÓN (02) BRAND EXPERIENCE ================= */}
              <div className="flex flex-col mt-16 sm:mt-20">
                <div className={`text-[13px] sm:text-[14px] font-normal leading-tight ${
                  isDark ? 'text-white/85' : 'text-black'
                } select-none mb-6 sm:mb-8`}>
                  <p>(02)</p>
                  <p className="mt-4">Project</p>
                  <p>Overview</p>
                </div>
                
                <h2 className={`text-[1.75rem] sm:text-[2.15rem] lg:text-[2.6rem] font-[400] md:font-[350] tracking-[-0.03em] leading-[1.12] ${
                  isDark ? 'text-white' : 'text-black'
                } max-w-[820px]`}>
                  Elevating the guest experience
                </h2>
                
                <div className={`flex flex-col gap-5 sm:gap-6 text-[0.95rem] sm:text-[1.02rem] md:text-[1.06rem] ${
                  isDark ? 'text-gray-300' : 'text-[#222222]'
                } font-light leading-[1.58] max-w-[780px] mt-8 sm:mt-10`}>
                  <p>
                    We aimed to enhance the guest experience by creating customed influencer kits for special guests and brand friends. Our kits were designed to reflect the event's stadium theme, with a packaging design that showcased a bottle of Heineken as the central element and illustrations of the fans unique characteristics on the stands. These illustrations were later animated to use as part of the event visuals. In addition to the visually appealing packaging, the kits included a super premium VIP pass made in engraved aluminium, an invitation card and brand merchandise.
                  </p>
                  <p>
                    This combination of practical and aesthetic elements created a memorable and valuable experience for the guests, while also increasing brand awareness and engagement on social media. In short, the Heineken Fest influencer kit was the key to a knockout event! By combining a fun concept, engaging visuals, and practical elements, we created a kit that made the guests feel like VIPs and helped the brand shine bright on social media.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

