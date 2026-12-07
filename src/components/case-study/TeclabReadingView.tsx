import React from 'react';
import { AppView } from '../../types';
import { MaskTextReveal } from '../MaskTextReveal';
import {
  TeclabContainerCraneModule,
  TeclabStreetTotemModule,
  TeclabNeonIsotypeSquareModule,
  TeclabIphoneScreenModule,
  TeclabTypeAndColorModule,
  TeclabIconographyGridModule,
  TeclabIsometricSystemModule,
  TeclabBusinessCardsModule,
  TeclabStationeryModule,
  TeclabSocialCarouselModule,
  TeclabWebExperienceModule,
  TeclabHoardingPanoramicModule
} from './TeclabShowcaseModules';

export interface TeclabReadingViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

export const TeclabReadingView: React.FC<TeclabReadingViewProps> = ({
  theme = "dark"
}) => {
  const isDark = theme === "dark";

  return (
    <div 
      id="teclab-reading-view"
      className={`w-full transition-colors duration-500 ${
        isDark ? "bg-[#111111] text-[#F3F4F6]" : "bg-[#ffffff] text-[#111111]"
      } pb-20 sm:pb-28`}
    >
      {/* 2-COLUMN SPLIT READING VIEW: NARROW 1-COLUMN STACK LEFT + STICKY EDITORIAL RIGHT */}
      <section className="w-full px-4 sm:px-6 md:px-10 max-w-[1920px] mx-auto pt-24 sm:pt-32">
        <div className="flex flex-col md:flex-row gap-10 lg:gap-16 xl:gap-24 items-start relative">
          
          {/* =========================================================================
              LEFT COLUMN: 12 Visual Showcase Modules stacked in 1 narrow column
              ========================================================================= */}
          <div className="w-full md:w-[36%] lg:w-[34%] xl:w-[33%] flex flex-col gap-3 sm:gap-4 shrink-0">
            
            <div id="reading-module-crane" className="w-full">
              <TeclabContainerCraneModule />
            </div>

            <div id="reading-module-totem" className="w-full">
              <TeclabStreetTotemModule />
            </div>

            <div id="reading-module-isotype" className="w-full">
              <TeclabNeonIsotypeSquareModule />
            </div>

            <div id="reading-module-iphone" className="w-full">
              <TeclabIphoneScreenModule />
            </div>

            <div id="reading-module-typography" className="w-full">
              <TeclabTypeAndColorModule />
            </div>

            <div id="reading-module-iconography" className="w-full">
              <TeclabIconographyGridModule />
            </div>

            <div id="reading-module-isometric" className="w-full">
              <TeclabIsometricSystemModule />
            </div>

            <div id="reading-module-cards" className="w-full">
              <TeclabBusinessCardsModule fullWidth />
            </div>

            <div id="reading-module-stationery" className="w-full">
              <TeclabStationeryModule fullWidth />
            </div>

            <div id="reading-module-social" className="w-full">
              <TeclabSocialCarouselModule />
            </div>

            <div id="reading-module-web" className="w-full">
              <TeclabWebExperienceModule />
            </div>

            <div id="reading-module-hoarding" className="w-full">
              <TeclabHoardingPanoramicModule />
            </div>

          </div>

          {/* =========================================================================
              RIGHT COLUMN: Sticky Editorial Project Overview & Details
              ========================================================================= */}
          <div className="w-full md:w-[64%] lg:w-[66%] xl:w-[67%] md:sticky md:top-28 flex flex-col max-w-[780px] lg:pl-10 xl:pl-16">
            
            {/* (01) Project Overview eyebrow */}
            <div className={`text-[13px] sm:text-[14px] font-normal leading-tight ${
              isDark ? 'text-white/85' : 'text-black'
            } select-none mb-6 sm:mb-8`}>
              <p>(01)</p>
              <p className="mt-4">Project</p>
              <p>Overview</p>
            </div>

            {/* Main Headline */}
            <MaskTextReveal
              as="h1"
              className={`text-[1.75rem] sm:text-[2.15rem] md:text-[2.45rem] lg:text-[2.75rem] font-[400] tracking-[-0.03em] leading-[1.12] ${
                isDark ? 'text-white' : 'text-black'
              }`}
              text="Teclab, a construction services company, come to us to share their vision of revitalizing their identity."
            />

            {/* Introductory Paragraph */}
            <div className={`text-[0.95rem] sm:text-[1.05rem] ${
              isDark ? 'text-gray-300' : 'text-[#333333]'
            } font-light leading-[1.6] mt-8 sm:mt-10`}>
              <MaskTextReveal
                as="p"
                delay={0.14}
                text="Guided by their vision, we crafted a refreshed logo and iconography, incorporating the essence of Teclab's rich heritage while infusing it with a contemporary touch. Drawing inspiration from the strength and durability found in engineering and architecture, we employed angled elements that resonate with stability and resilience."
              />
            </div>

            {/* (DETAILS) Technical Specs Table */}
            <div className="flex flex-col text-[0.875rem] sm:text-[0.95rem] mt-10 sm:mt-12">
              <div className={`pb-3 border-b ${
                isDark ? 'border-white/20 text-white/90' : 'border-black/20 text-black'
              } font-normal tracking-wide`}>
                <span>(DETAILS)</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#555555]'}>Type</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Rebrand</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#555555]'}>Year</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>2024</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#555555]'}>Country</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Perú</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              }`}>
                <span className={isDark ? 'text-gray-400' : 'text-[#555555]'}>Sources</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'} text-right`}>
                  Illustration, Graphic Design
                </span>
              </div>
            </div>

            {/* Extended Editorial In-Depth Narrative */}
            <div className={`flex flex-col gap-5 text-[0.95rem] sm:text-[1.05rem] ${
              isDark ? 'text-gray-300' : 'text-[#333333]'
            } font-light leading-[1.6] mt-10 sm:mt-12 pb-8`}>
              <p>
                As experts in their field, they understand the vast range of chemical products available in the construction industry, each with its unique properties, their differentiating factor lies in their unwavering commitment to using the finest materials, adhering to stringent quality standards, and fostering strong client relationships based on trust and reliability. These principles form the bedrock of their brand, distinguishing them as a reliable and respected partner.
              </p>

              <p>
                Collaborating closely with the Teclab team, we embarked on a comprehensive rebranding process to bring their image into the modern age. Guided by their vision, we crafted a refreshed logo and iconography, incorporating the essence of Teclab's rich heritage while infusing it with a contemporary touch. Drawing inspiration from the strength and durability found in engineering and architecture, we employed angled elements that resonate with stability and resilience. Embracing the layers and composition of flooring materials, we created dynamic patterns that span various applications. Complemented by a sophisticated typographic style and clean illustrations reminiscent of architectural plans and precise line drawings, the overall brand system exudes a sense of structure, modernity, and innovation.
              </p>

              <p>
                The result is a brand that stands confidently in the present, honoring its roots while embracing the possibilities of the future. Teclab's reimagined identity positions them as a forward-thinking industry leader, ready to take on new challenges and excel in today's ever-changing business landscape. Teclab's successful rebranding journey is a testament to their adaptability and commitment to staying at the forefront of the industry. Their unwavering dedication to delivering the highest standards of quality, customer commitment, and innovative solutions ensures that they remain a trusted partner for corporations seeking excellence in housing and construction.
              </p>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
};
