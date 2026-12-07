import React from 'react';
import { AppView } from '../../types';
import { MaskTextReveal } from '../MaskTextReveal';

interface BarrettSessionsReadingViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

export const BarrettSessionsReadingView: React.FC<BarrettSessionsReadingViewProps> = ({ 
  theme = "light"
}) => {
  const isDark = theme === "dark";

  return (
    <div className={`w-full min-h-screen transition-colors duration-500 ${
      isDark ? "bg-[#0c0c0d] text-[#F3F4F6]" : "bg-white text-[#111111]"
    } pb-20 sm:pb-28`}>
      
      <div className="w-full px-4 sm:px-6 md:px-10 max-w-[1920px] mx-auto pt-24 sm:pt-32">
        <div className="flex flex-col md:flex-row gap-10 lg:gap-16 xl:gap-24 items-start relative">
          
          {/* LEFT COLUMN: 1-COLUMN EDITORIAL GALLERY STACK */}
          <div className="w-full md:w-[36%] lg:w-[34%] xl:w-[33%] flex flex-col gap-3 sm:gap-4 shrink-0">
            
            {/* 01: Blue Star Circular Mark */}
            <div className="w-full overflow-hidden bg-[#7E85F7]">
              <img
                src="/images/barrett_rd_01_blue_star.webp"
                alt="Barrett Sessions Blue 3D Star"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 02: Lucho Zeballos Portrait */}
            <div className="w-full overflow-hidden bg-neutral-900">
              <img
                src="/images/barrett_rd_02_lucho.webp"
                alt="Lucho Zeballos DJ Portrait"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 03: Fluid Blue 3D Sculpture */}
            <div className="w-full overflow-hidden bg-[#7D87EF]">
              <img
                src="/images/barrett_rd_03_fluid_blue.webp"
                alt="Barrett Fluid Blue 3D Sculpture"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 04: Blue Trio Mobile Screens (Lucho Zeballos) */}
            <div className="w-full overflow-hidden bg-[#4657BE]">
              <img
                src="/images/barrett_rd_04_lucho_phones.webp"
                alt="Barrett Sessions Mobile Screens Lucho Zeballos"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 05: Marquee Divider */}
            <div className={`w-full overflow-hidden py-2 sm:py-2.5 border-y ${
              isDark ? 'border-white/25 bg-[#141416] text-white' : 'border-black/40 bg-white text-[#111111]'
            } select-none my-1`}>
              <div className="flex whitespace-nowrap animate-marquee-left text-[11px] sm:text-xs font-normal tracking-wide">
                <span className="mx-2">Music to share ≈ Move and chill » Groove and shine ∞ Chill and flow » Music to share ≈ Move and chill » Groove and shine ∞</span>
                <span className="mx-2">Music to share ≈ Move and chill » Groove and shine ∞ Chill and flow » Music to share ≈ Move and chill » Groove and shine ∞</span>
              </div>
            </div>

            {/* 06: 4-Panel Brand Icons Strip */}
            <div className="w-full overflow-hidden bg-neutral-200">
              <img
                src="/images/barrett_rd_05_four_strip.webp"
                alt="Barrett Sessions 3D Sonic Objects Series"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 07: Ruqyay Wayra Portrait */}
            <div className="w-full overflow-hidden bg-[#A2292E]">
              <img
                src="/images/barrett_mod_07a_ruqyay.webp"
                alt="Ruqyay Wayra Portrait"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 08: Red Velvet 3D Blob */}
            <div className="w-full overflow-hidden bg-[#E8523B]">
              <img
                src="/images/barrett_mod_07b_red_blob.webp"
                alt="Barrett Red Velvet 3D Blob"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 09: Crimson Trio Mobile Screens (Ruqyay Wayra) */}
            <div className="w-full overflow-hidden bg-[#B22729]">
              <img
                src="/images/barrett_mod_06_ruqyay_phones.webp"
                alt="Barrett Sessions Mobile Screens Ruqyay Wayra"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 10: Marquee Divider */}
            <div className={`w-full overflow-hidden py-2 sm:py-2.5 border-y ${
              isDark ? 'border-white/25 bg-[#141416] text-white' : 'border-black/40 bg-white text-[#111111]'
            } select-none my-1`}>
              <div className="flex whitespace-nowrap animate-marquee-left text-[11px] sm:text-xs font-normal tracking-wide">
                <span className="mx-2">Music to share ≈ Move and chill » Groove and shine ∞ Chill and flow » Music to share ≈ Move and chill » Groove and shine ∞</span>
                <span className="mx-2">Music to share ≈ Move and chill » Groove and shine ∞ Chill and flow » Music to share ≈ Move and chill » Groove and shine ∞</span>
              </div>
            </div>

            {/* 11: MacBook Pro on Acoustic Foam (TOLINCHILOVE) */}
            <div className="w-full overflow-hidden bg-black">
              <img
                src="/images/barrett_mod_08_macbook.webp"
                alt="Barrett Sessions TOLINCHILOVE Laptop Showcase"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 12: Hand Holding Red Canvas Tote Bag */}
            <div className="w-full overflow-hidden bg-neutral-200">
              <img
                src="/images/barrett_rd_10_tote_bag.webp"
                alt="Barrett Sessions Red Tote Bag"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 13: White Back-Print T-Shirt */}
            <div className="w-full overflow-hidden bg-neutral-900">
              <img
                src="/images/barrett_rd_11_tshirt_back.webp"
                alt="Barrett Sessions Relax and Flow T-Shirt"
                className="w-full h-auto block object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>

          {/* RIGHT COLUMN: STICKY EDITORIAL NARRATIVE */}
          <div className="w-full md:w-[64%] lg:w-[66%] xl:w-[67%] md:sticky md:top-28 flex flex-col max-w-[780px] lg:pl-8 xl:pl-14">
            
            {/* (01) Project Overview */}
            <div className={`text-[13px] sm:text-[14px] font-normal leading-[1.35] ${
              isDark ? 'text-white' : 'text-black'
            } select-none`}>
              <p>(01)</p>
              <p className="mt-5 sm:mt-6">Project</p>
              <p>Overview</p>
            </div>

            <MaskTextReveal
              as="h1"
              className={`mt-8 sm:mt-10 text-[1.75rem] sm:text-[2.1rem] md:text-[2.35rem] lg:text-[2.65rem] font-[400] tracking-[-0.03em] leading-[1.12] ${
                isDark ? 'text-white' : 'text-black'
              }`}
              text="More than just showcasing artists, Barrett Sessions is a testament to our love for culture and music, creating a space where you can unwind and immerse yourself in great tunes."
            />

            <MaskTextReveal
              as="p"
              delay={0.14}
              className={`mt-6 sm:mt-8 text-[0.95rem] sm:text-[1.05rem] leading-[1.6] font-light ${
                isDark ? 'text-neutral-300' : 'text-[#222222]'
              }`}
              text="Our graphics and concept are inspired by fluidity, mirroring the movement and rhythm of music itself. Through dynamic shapes and flowing designs, we capture the essence of musical fluidity and the vibrant energy it evokes. Designed primarily for digital formats, we've also adapted our visuals for print to amplify their impact."
            />

            <MaskTextReveal
              as="p"
              delay={0.22}
              className={`mt-5 sm:mt-6 text-[0.95rem] sm:text-[1.05rem] leading-[1.6] font-light ${
                isDark ? 'text-neutral-300' : 'text-[#222222]'
              }`}
              text="Our color palette sets the mood for each live session, with soothing blues for relaxed vibes, energetic reds for lively performances, and a touch of experimental yellow to push boundaries. As we continue to build and develop the platform, we invite you to join us on this musical journey."
            />

            {/* TABLA (DETAILS) */}
            <div className="mt-10 sm:mt-12 w-full">
              <div className={`pb-3 border-b ${
                isDark ? 'border-white/20 text-white' : 'border-black/25 text-black'
              } text-xs sm:text-sm font-normal tracking-wide select-none`}>
                <span>(DETAILS)</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              } text-xs sm:text-sm`}>
                <span className={isDark ? 'text-neutral-400' : 'text-black/75 font-light'}>Type</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Brand</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              } text-xs sm:text-sm`}>
                <span className={isDark ? 'text-neutral-400' : 'text-black/75 font-light'}>Year</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>2021</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              } text-xs sm:text-sm`}>
                <span className={isDark ? 'text-neutral-400' : 'text-black/75 font-light'}>Country</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Perú</span>
              </div>
              
              <div className={`flex items-center justify-between py-3 sm:py-3.5 border-b ${
                isDark ? 'border-white/20' : 'border-black/20'
              } text-xs sm:text-sm`}>
                <span className={isDark ? 'text-neutral-400' : 'text-black/75 font-light'}>Sources</span>
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'} text-right`}>Production, Event</span>
              </div>
            </div>

            {/* (02) Branding Experiences */}
            <div className={`mt-14 sm:mt-16 text-[13px] sm:text-[14px] font-normal leading-[1.35] ${
              isDark ? 'text-white' : 'text-black'
            } select-none`}>
              <p>(02)</p>
              <p className="mt-5 sm:mt-6">Branding</p>
              <p>Experiences</p>
            </div>

            <MaskTextReveal
              as="h2"
              delay={0.1}
              className={`mt-8 sm:mt-10 text-[1.65rem] sm:text-[2rem] md:text-[2.25rem] font-[400] tracking-[-0.03em] leading-[1.12] ${
                isDark ? 'text-white' : 'text-black'
              }`}
              text="Elevating the guest experience"
            />

            <MaskTextReveal
              as="p"
              delay={0.18}
              className={`mt-6 sm:mt-7 text-[0.95rem] sm:text-[1.05rem] leading-[1.6] font-light ${
                isDark ? 'text-neutral-300' : 'text-[#222222]'
              }`}
              text="Embracing the spirit of creativity and camaraderie, our agency team has enthusiastically stepped into the spotlight to embody the characters depicted in our key visuals. With contagious energy and a shared passion for music, we've infused our sessions with our own unique dance moves, enhancing the sense of belonging and community within our platform. By dancing alongside the artists, we're not just spectators — we're active participants, contributing to the vibrant atmosphere and leaving our mark on the musical landscape. Join us as we dance our way to immortality, celebrating the joy of music and the power of unity."
            />

          </div>
        </div>
      </div>
    </div>
  );
};
