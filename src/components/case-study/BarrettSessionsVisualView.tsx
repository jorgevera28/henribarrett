import React from 'react';
import { AppView } from '../../types';

interface BarrettSessionsVisualViewProps {
  theme?: "dark" | "light";
  onNavigate?: (view: AppView) => void;
}

export const BarrettSessionsVisualView: React.FC<BarrettSessionsVisualViewProps> = ({ 
  theme = "light"
}) => {
  const isDark = theme === "dark";

  return (
    <div className={`w-full transition-colors duration-500 ${
      isDark ? "bg-[#0c0c0d] text-[#F3F4F6]" : "bg-[#ECECEE] text-[#111111]"
    } pb-20 sm:pb-28`}>
      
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
              More than just showcasing artists, Barrett Sessions is a testament to our love for culture and music, creating a space where you can unwind and immerse yourself in great tunes.
            </h1>
            
            {/* Editorial Paragraphs */}
            <div className={`flex flex-col gap-6 text-[1.05rem] sm:text-[1.15rem] ${isDark ? 'text-neutral-300' : 'text-[#222222]'} font-light leading-[1.6] max-w-[840px] mt-10 sm:mt-14`}>
              <p>
                Our graphics and concept are inspired by fluidity, mirroring the movement and rhythm of music itself. Through dynamic shapes and flowing designs, we capture the essence of musical fluidity and the vibrant energy it evokes. Designed primarily for digital formats, we've also adapted our visuals for print to amplify their impact.
              </p>
              <p>
                Our color palette sets the mood for each live session, with soothing blues for relaxed vibes, energetic reds for lively performances, and a touch of experimental yellow to push boundaries. As we continue to build and develop the platform, we invite you to join us on this musical journey.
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
                <span className={`font-normal ${isDark ? 'text-white' : 'text-black'}`}>Production, Event</span>
              </div>
              
            </div>
            
          </div>
        </div>
      </section>

      {/* VISUAL SHOWCASE MODULES */}
      <div className="w-full px-3 sm:px-6 md:px-8 max-w-[1920px] mx-auto flex flex-col gap-3 sm:gap-4">
        
        {/* ROW 1: Halftone Glitch Coordinates Artwork */}
        <section className="w-full overflow-hidden bg-black aspect-[1859/973]">
          <img
            src="/images/barrett_mod_01_glitch.webp"
            alt="Barrett Sessions Motion Tracking Visual"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* ROW 2: Red Poster + Sitting Person Holding Red Tote Bag */}
        <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <div className="w-full aspect-[916/1282] overflow-hidden bg-[#1a1a1a]">
            <img
              src="/images/barrett_mod_02a_poster.webp"
              alt="Barrett Sessions Red Poster and Cables"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full aspect-[916/1282] overflow-hidden bg-neutral-300">
            <img
              src="/images/barrett_mod_02b_chair_tote.webp"
              alt="Barrett Sessions Editorial Tote Bag"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* ROW 3: Metallic Liquid 3D Barrett Emblem */}
        <section className="w-full overflow-hidden bg-black aspect-[1859/1035]">
          <img
            src="/images/barrett_mod_03_chrome_oval.webp"
            alt="Barrett Metallic Chrome 3D Emblem"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* ROW 4: Crimson Halftone Studio & Live Session Collage */}
        <section className="w-full overflow-hidden bg-black aspect-[1861/1062]">
          <img
            src="/images/barrett_mod_04_live_collage.webp"
            alt="Barrett Sessions Live Experience Collage"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* ROW 5: Red Technical Graphic Spec Sheet */}
        <section className="w-full overflow-hidden bg-[#EE0000] aspect-[1861/1062]">
          <img
            src="/images/barrett_mod_05_red_spec.webp"
            alt="Barrett Sessions Graphic System Specification"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* ROW 6: Section (02) Brand Experience */}
        <section className="w-full py-16 sm:py-24 lg:py-28 px-4 sm:px-10 md:px-14">
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] lg:grid-cols-[38%_1fr] gap-8 md:gap-12 items-start max-w-[1680px] mx-auto">
            <div className={`text-[13px] sm:text-[14px] font-normal leading-[1.35] ${isDark ? 'text-white/90' : 'text-black'} select-none`}>
              <p>(02)</p>
              <p className="mt-5 sm:mt-6">Brand<br />Experience</p>
            </div>
            <div className="flex flex-col max-w-[760px]">
              <h2 className={`text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem] font-[400] tracking-[-0.03em] leading-[1.12] ${isDark ? 'text-white' : 'text-black'}`}>
                Elevating the guest<br className="hidden sm:inline" /> experience
              </h2>
              <p className={`mt-6 sm:mt-8 text-[0.95rem] sm:text-[1.0625rem] leading-[1.6] font-light ${isDark ? 'text-neutral-300' : 'text-[#222222]'}`}>
                Embracing the spirit of creativity and camaraderie, our agency team has enthusiastically stepped into the spotlight to embody the characters depicted in our key visuals. With contagious energy and a shared passion for music, we've infused our sessions with our own unique dance moves, enhancing the sense of belonging and community within our platform. By dancing alongside the artists, we're not just spectators — we're active participants, contributing to the vibrant atmosphere and leaving our mark on the musical landscape. Join us as we dance our way to immortality, celebrating the joy of music and the power of unity.
              </p>
            </div>
          </div>
        </section>

        {/* ROW 7: Crimson Trio of Mobile Posters (Ruqyay Wayra) */}
        <section className="w-full overflow-hidden bg-[#B22729] aspect-[1795/979]">
          <img
            src="/images/barrett_mod_06_ruqyay_phones.webp"
            alt="Barrett Sessions Mobile Screens Ruqyay Wayra"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* ROW 8: Ruqyay Portrait + Red Velvet 3D Blob */}
        <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <div className="w-full aspect-[916/1282] overflow-hidden bg-[#A2292E]">
            <img
              src="/images/barrett_mod_07a_ruqyay.webp"
              alt="Ruqyay Portrait"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full aspect-[916/1282] overflow-hidden bg-[#E8523B]">
            <img
              src="/images/barrett_mod_07b_red_blob.webp"
              alt="Barrett Red Velvet 3D Blob"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* ROW 9: Kinetic Marquee Strip */}
        <section className={`w-full overflow-hidden py-3 sm:py-4 border-y ${
          isDark ? 'border-white/25 bg-[#141416] text-white' : 'border-black/40 bg-[#F4F4F5] text-[#111111]'
        } select-none`}>
          <div className="flex whitespace-nowrap animate-marquee-left text-base sm:text-xl md:text-2xl font-normal tracking-[-0.01em]">
            <span className="mx-3">Move and chill » Groove and shine ∞ Chill and flow » Music to share ≈ Move and chill » Groove and shine ∞ Chill and flow » Music to share ≈</span>
            <span className="mx-3">Move and chill » Groove and shine ∞ Chill and flow » Music to share ≈ Move and chill » Groove and shine ∞ Chill and flow » Music to share ≈</span>
          </div>
        </section>

        {/* ROW 10: MacBook Pro on Acoustic Pyramid Foam (TOLINCHILOVE) */}
        <section className="w-full overflow-hidden bg-black aspect-[1859/1464]">
          <img
            src="/images/barrett_mod_08_macbook.webp"
            alt="Barrett Sessions TOLINCHILOVE Laptop Showcase"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </section>

        {/* ROW 11: Merchandise Pair — Hand Holding Red Tote + Relax and Flow T-Shirt */}
        <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-4">
          <div className="w-full aspect-[916/1282] overflow-hidden bg-neutral-200">
            <img
              src="/images/barrett_rd_10_tote_bag.webp"
              alt="Barrett Sessions Red Canvas Tote Bag"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full aspect-[916/1282] overflow-hidden bg-neutral-900">
            <img
              src="/images/barrett_rd_11_tshirt_back.webp"
              alt="Barrett Sessions Relax and Flow T-Shirt"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

      </div>
    </div>
  );
};
