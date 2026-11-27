import React from 'react';
import { AppView } from '../../types';

interface ChichaSuMareReadingViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

const READING_GALLERY_IMAGES = [
  {
    src: "/images/chicha_mod_01_logo_banner.webp",
    alt: "Chicha Su Mare - Official Logotype over Gradient",
    aspect: "aspect-[1864/854]"
  },
  {
    src: "/images/chicha_mod_02_posters_trio.webp",
    alt: "Chicha Su Mare - Music Festival Posters Lineup",
    aspect: "aspect-[1864/854]"
  },
  {
    src: "/images/chicha_mod_03a_grid_logo.webp",
    alt: "Chicha Su Mare Logotype Grid Construction",
    aspect: "aspect-[922/1288]"
  },
  {
    src: "/images/chicha_mod_03b_instagram_phone.webp",
    alt: "Festival Chicha Su Mare Official Instagram Mockup",
    aspect: "aspect-[922/1288]"
  },
  {
    src: "/images/chicha_mod_04_social_grid.webp",
    alt: "Chicha Su Mare Social Media Campaign Posts",
    aspect: "aspect-[1864/1066]"
  },
  {
    src: "/images/chicha_mod_05_stories_showcase.webp",
    alt: "Chicha Su Mare Vertical Instagram Stories Lineup",
    aspect: "aspect-[1864/1066]"
  },
  {
    src: "/images/chicha_mod_06_color_typography.webp",
    alt: "Chicha Su Mare Color System & Typography Spec",
    aspect: "aspect-[1864/1041]"
  },
  {
    src: "/images/chicha_mod_07a_can_mockup.webp",
    alt: "Chicha Su Mare Beverage Can Packaging",
    aspect: "aspect-[922/1287]"
  },
  {
    src: "/images/chicha_mod_07b_tote_bag.webp",
    alt: "Chicha Su Mare Tote Bag Merch",
    aspect: "aspect-[922/1287]"
  },
  {
    src: "/images/chicha_mod_08_pattern.webp",
    alt: "Andean & Shipibo Inspired Geometric Pattern",
    aspect: "aspect-[1864/644]"
  },
  {
    src: "/images/chicha_mod_09_phrase_ring.webp",
    alt: "Chicha Su Mare Lyric Typography Artwork",
    aspect: "aspect-[1864/1065]"
  },
  {
    src: "/images/chicha_mod_10_festival_stage.webp",
    alt: "Chicha Su Mare Festival Stage Scenography",
    aspect: "aspect-[1864/1041]"
  },
  {
    src: "/images/chicha_mod_11_wristbands.webp",
    alt: "Chicha Su Mare Festival Wristbands",
    aspect: "aspect-[1864/665]"
  },
  {
    src: "/images/chicha_mod_12a_flags.webp",
    alt: "Chicha Su Mare Outdoor Vertical Flags",
    aspect: "aspect-[922/1008]"
  },
  {
    src: "/images/chicha_mod_12b_wall_banners.webp",
    alt: "Chicha Su Mare Outdoor Wall Banners",
    aspect: "aspect-[922/1008]"
  }
];

export const ChichaSuMareReadingView: React.FC<ChichaSuMareReadingViewProps> = ({ 
  theme = "light"
}) => {
  const isDark = theme === "dark";

  return (
    <div className={`w-full transition-colors duration-500 ${
      isDark ? "bg-[#0a0a0a] text-[#F3F4F6]" : "bg-white text-[#111111]"
    } pb-28 sm:pb-36`}>
      
      {/* 2-COLUMN SPLIT LAYOUT: FOTOS A LA IZQUIERDA Y BLOQUE EDITORIAL FIJO A LA DERECHA (STICKY) */}
      <section className="w-full px-6 sm:px-10 md:px-14 lg:px-20 pt-24 sm:pt-32 md:pt-36 max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row gap-10 lg:gap-16 xl:gap-24">
          
          {/* =========================================================================
              COLUMNA IZQUIERDA: Galería de imágenes completa del caso
              ========================================================================= */}
          <div className="w-full md:w-[46%] lg:w-[44%] xl:w-[42%] flex flex-col gap-5 sm:gap-6 shrink-0">
            {READING_GALLERY_IMAGES.map((item, idx) => (
              <div key={idx} className={`w-full overflow-hidden rounded-[6px] shadow-sm ${item.aspect} bg-neutral-100`}>
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover pointer-events-none"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* =========================================================================
              COLUMNA DERECHA: Bloque editorial sticky
              ========================================================================= */}
          <div className="w-full md:w-[54%] lg:w-[56%] xl:w-[58%]">
            <div className="md:sticky md:top-28 lg:top-32 flex flex-col pt-2">
              
              {/* Encabezado: (01) Project Overview */}
              <div className={`text-sm sm:text-[0.95rem] font-normal leading-[1.35] ${
                isDark ? 'text-white/80' : 'text-black/85'
              } select-none mb-6`}>
                <span>(01) Project Overview</span>
              </div>
              
              {/* Titular Principal Exacto */}
              <h1 className={`text-[2rem] sm:text-[2.6rem] lg:text-[3.25rem] font-[350] tracking-[-0.025em] leading-[1.1] ${
                isDark ? 'text-white' : 'text-black'
              }`}>
                Bringing Chicha culture into a new generation
              </h1>
              
              {/* Párrafos Editoriales Exactos */}
              <div className={`flex flex-col gap-5 sm:gap-6 text-[1rem] sm:text-[1.08rem] ${
                isDark ? 'text-gray-300' : 'text-[#2a2a2a]'
              } font-light leading-[1.65] mt-8 sm:mt-10 max-w-[760px]`}>
                <p>
                  Chicha Su Mare is a Peruvian music festival created to bring Chicha culture closer to new audiences, celebrating its roots while giving it a contemporary voice. Born from the fusion of Andean, Amazonian, and urban influences, Chicha represents more than music — it is an expression of cultural identity, resilience, and collective energy. The festival embraces this heritage, transforming its vibrant spirit into an experience that connects tradition with new generations.
                </p>
                <p>
                  The visual identity reinterprets traditional Chicha graphics through bold typography, vibrant color contrasts, expressive illustrations, and a dynamic modular system. Inspired by the cultural fusion behind the genre, the graphic language incorporates Andean and Shipibo-inspired patterns, symbolic characters, and playful motion. At its core, the Chicha Gene represents the rhythm that connects individuals through music and shared experiences, creating a flexible identity that celebrates Chicha's past while projecting its energy into the future.
                </p>
                <p>
                  Inspired by the vibrant spirit of Chicha, the visual identity combines bold typography, expressive illustrations, and cultural influences to create a dynamic graphic language. It&apos;s more than music; it&apos;s celebrating culture through visual expression.
                </p>
                <p>
                  The identity brings together vibrant colors, symbolic elements, and playful compositions inspired by Peru&apos;s rich cultural heritage. Through a flexible graphic system, Chicha Su Mare transforms the energy of music into a visual experience that connects tradition, creativity, and new generations.
                </p>
              </div>
              
              {/* Tabla de Detalles */}
              <div className="flex flex-col text-[0.92rem] sm:text-[0.98rem] max-w-[760px] mt-10 sm:mt-12">
                <div className={`pb-3 border-b ${
                  isDark ? 'border-white/20 text-white/90' : 'border-black/25 text-black'
                } font-medium tracking-wide`}>
                  <span>(DETAILS)</span>
                </div>
                
                <div className={`flex items-center justify-between py-3.5 border-b ${
                  isDark ? 'border-white/15' : 'border-black/15'
                }`}>
                  <span className={isDark ? 'text-gray-400' : 'text-[#444]'}>Type</span>
                  <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Music Festival Identity</span>
                </div>
                
                <div className={`flex items-center justify-between py-3.5 border-b ${
                  isDark ? 'border-white/15' : 'border-black/15'
                }`}>
                  <span className={isDark ? 'text-gray-400' : 'text-[#444]'}>Year</span>
                  <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>2025</span>
                </div>
                
                <div className={`flex items-center justify-between py-3.5 border-b ${
                  isDark ? 'border-white/15' : 'border-black/15'
                }`}>
                  <span className={isDark ? 'text-gray-400' : 'text-[#444]'}>Country</span>
                  <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Perú</span>
                </div>
                
                <div className={`flex items-center justify-between py-3.5 border-b ${
                  isDark ? 'border-white/15' : 'border-black/15'
                }`}>
                  <span className={isDark ? 'text-gray-400' : 'text-[#444]'}>Sources</span>
                  <span className={`font-normal ${isDark ? 'text-white' : 'text-black'} text-right leading-snug`}>
                    Branding, Graphic Design,<br className="hidden sm:inline" /> Illustration & Motion Design
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
