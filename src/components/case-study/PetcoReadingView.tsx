import React from 'react';
import { AppView } from '../../types';
import { MaskTextReveal } from '../MaskTextReveal';

interface PetcoReadingViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

export const PetcoReadingView: React.FC<PetcoReadingViewProps> = ({ 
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
            
            {/* 01. Pack de dos cajas Cannabidol */}
            <div className="w-full overflow-hidden bg-[#5faee3]">
              <img 
                src="/images/petco_mod_01_boxes_hero.webp" 
                alt="PETCO Cannabidol Packaging Boxes"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 02. Diorama de colina verde con caja de Cannabidol */}
            <div className="w-full overflow-hidden bg-[#4fa5e6]">
              <img 
                src="/images/petco_mod_02a_cbd_diorama.webp" 
                alt="PETCO Cannabidol Box in Hill Diorama"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 03. Mascota perrito ilustrado en fondo amarillo claro */}
            <div className="w-full overflow-hidden bg-[#fef387]">
              <img 
                src="/images/petco_mod_02b_dog_yellow.webp" 
                alt="PETCO Illustrated Dog Mascot on Light Yellow"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 04. Diorama panorámico con 3 cajas en colinas verdes */}
            <div className="w-full overflow-hidden bg-[#0060df]">
              <img 
                src="/images/petco_mod_03_trio_diorama.webp" 
                alt="PETCO Diorama Trio of Packaging Boxes"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 05. Cuadrado azul con logotipo orgánico PETCO */}
            <div className="w-full overflow-hidden bg-[#0071C5]">
              <img 
                src="/images/petco_mod_04a_logo_blue.webp" 
                alt="PETCO Organic Rounded Wordmark on Blue"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 06. Muestrario de paleta de color */}
            <div className="w-full overflow-hidden bg-[#fef387]">
              <img 
                src="/images/petco_mod_04b_swatches.webp" 
                alt="PETCO Brand Color Palette Swatches"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 07. Diorama rosa con pote Petco Mobility */}
            <div className="w-full overflow-hidden bg-[#f26d84]">
              <img 
                src="/images/petco_mod_05_mobility_diorama.webp" 
                alt="PETCO Mobility Jar in Pink Papercraft Diorama"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 08. Plano técnico de troquel Cannabidol */}
            <div className="w-full overflow-hidden bg-[#f26d84]">
              <img 
                src="/images/petco_mod_06a_dieline_cbd.webp" 
                alt="PETCO Cannabidol Packaging Dieline Blueprint"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 09. Etiqueta extendida PETCO Mobility */}
            <div className="w-full overflow-hidden bg-[#f26d84]">
              <img 
                src="/images/petco_mod_07_mobility_label.webp" 
                alt="PETCO Mobility 230gr Packaging Label"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 10. Botella de gotas de CBD flotando en diorama */}
            <div className="w-full overflow-hidden bg-[#0071C5]">
              <img 
                src="/images/petco_mod_06b_dropper_diorama.webp" 
                alt="PETCO Green Glass CBD Dropper Bottle in Nature Diorama"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 11. Valla publicitaria exterior en edificio */}
            <div className="w-full overflow-hidden bg-[#ececec]">
              <img 
                src="/images/petco_mod_08_billboard.webp" 
                alt="PETCO Outdoor Street Billboard Mockup"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 12. Póster verde con sello circular y titular */}
            <div className="w-full overflow-hidden bg-[#79c47e]">
              <img 
                src="/images/petco_mod_09a_digestion_poster.webp" 
                alt="PETCO Mejor nutrición, mejor digestión poster"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 13. Fotografía editorial con perro corgi en fondo lila */}
            <div className="w-full overflow-hidden bg-[#b7a8c6]">
              <img 
                src="/images/petco_mod_09b_girl_corgi.webp" 
                alt="Girl with Corgi Dog Petco Lifestyle Photography"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 14. Grilla de 8 tarjetas de campaña */}
            <div className="w-full overflow-hidden bg-[#b7a8c6]">
              <img 
                src="/images/petco_mod_10_social_grid.webp" 
                alt="PETCO 8-Tile Social Media Campaign Grid"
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
                text="Natural nutrition for your pets' Well-being"
              />
              
              <div className={`flex flex-col gap-5 text-[0.95rem] sm:text-[1.05rem] ${
                isDark ? 'text-gray-300' : 'text-[#222222]'
              } font-light leading-[1.6] mt-8 sm:mt-10`}>
                <MaskTextReveal
                  as="p"
                  delay={0.14}
                  text="Petco is committed to offering products made with locally sourced, natural ingredients with proven functional benefits, making it the ideal choice for pet owners seeking a healthy, natural alternative to enhance their pets' diet. By providing essential information about each ingredient's role, Petco empowers owners to make informed decisions that improve their pets' diet and overall well-being."
                />
                <MaskTextReveal
                  as="p"
                  delay={0.22}
                  text="The brand's graphic concept is inspired by the internal transformation pets experience through proper nutrition—a process of nutrient absorption and cellular renewal. Petco reflects this scientifically supported process with a playful approach, emphasizing the benefits of its products. Their taglines reinforce this message by celebrating the positive moments that better nutrition brings, like stronger bonds, livelier walks, and joyful companionship."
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
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Brand</span>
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
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'} text-right`}>Graphic Design</span>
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
                As a part of the brand identity, Petco's illustrations showcase the natural ingredients and how they help pets transform from the inside out.
              </h2>
              
              <div className={`flex flex-col gap-5 text-[0.95rem] sm:text-[1.05rem] ${
                isDark ? 'text-gray-300' : 'text-[#222222]'
              } font-light leading-[1.6] mt-6 sm:mt-8`}>
                <p>
                  It's not just about looking good; it's about feeling great too.
                </p>
                <p>
                  Petco in this nutritional and brings a positive change to the pets. It's more than just food; it's a lifestyle that promotes vitality and happiness for both pet owners and their furry companions. Petco - where every bite is a step towards a healthier, happier pet.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
