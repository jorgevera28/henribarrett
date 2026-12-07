import React from 'react';
import { MaskTextReveal } from '../MaskTextReveal';

export const UmanaReadingView = ({ theme = "dark" }: { theme?: "dark" | "light" }) => {
  const isDark = theme === "dark";

  return (
    <section
      className={`w-full transition-colors duration-500 ${
        isDark ? "bg-[#0a0a0a] text-[#F3F4F6]" : "bg-[#f5f5f5] text-[#111111]"
      } px-4 sm:px-8 md:px-12 lg:px-16 pb-20 lg:pb-32 pt-28 sm:pt-36`}
    >
      <div className="max-w-[1800px] mx-auto w-full flex flex-col md:flex-row gap-10 lg:gap-16 xl:gap-24">
        {/* COLUMNA IZQUIERDA: Galería de fotos en 1 sola columna (scroll natural) */}
        <div className="w-full md:w-[36%] lg:w-[34%] xl:w-[33%] flex flex-col gap-3 sm:gap-4 shrink-0">
          {/* 1. Architectural Geometric Panel */}
          <div className={`w-full overflow-hidden ${isDark ? "bg-black" : "bg-neutral-900"}`}>
            <img
              src="/images/umana_mod_01a_panel.webp"
              alt="Umana geometric architectural wall composition"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.015]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 2. Human Centered Architecture Concrete Block */}
          <div className={`w-full overflow-hidden ${isDark ? "bg-black" : "bg-neutral-900"}`}>
            <img
              src="/images/umana_mod_01b_human_centered.webp"
              alt="Human Centered Architecture brand card leaning against concrete block"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.015]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 3. Thermal Gradient Banner */}
          <div className={`w-full overflow-hidden ${isDark ? "bg-[#0e172a]" : "bg-neutral-200"}`}>
            <img
              src="/images/umana_mod_02_gradient.webp"
              alt="Umana thermal heat-map brand color gradient"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.01]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 4. Business Cards Stack on Concrete */}
          <div className={`w-full overflow-hidden ${isDark ? "bg-[#1a1a1a]" : "bg-neutral-200"}`}>
            <img
              src="/images/umana_mod_03a_cards.webp"
              alt="Nicolás La Rosa Founder and Director business cards stack on sunlit concrete"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.015]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 5. Stepped Spatial Frame over Thermal Gradient */}
          <div className={`w-full overflow-hidden ${isDark ? "bg-[#131e3a]" : "bg-neutral-200"}`}>
            <img
              src="/images/umana_mod_03b_frame_gradient.webp"
              alt="Umana stepped spatial outline over cyan-violet thermal gradient"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.015]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 6. Overhead Stationery & Mailer Flatlay */}
          <div className={`w-full overflow-hidden ${isDark ? "bg-[#1a1d24]" : "bg-neutral-200"}`}>
            <img
              src="/images/umana_mod_04_stationery.webp"
              alt="Umana corporate stationery flatlay with Dear Client letterhead and mailer"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.01]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 7. Purple Architectural Tube & Blueprints */}
          <div className={`w-full overflow-hidden ${isDark ? "bg-[#9c9c9e]" : "bg-neutral-300"}`}>
            <img
              src="/images/umana_mod_05_tube_blueprints.webp"
              alt="Umana purple architectural plan tube resting on floorplan blueprint"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.01]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 8. MacBook Pro on Concrete Plinth */}
          <div className="w-full overflow-hidden bg-[#080d17]">
            <img
              src="/images/umana_mod_08a_macbook.webp"
              alt="Umana web experience displayed on MacBook Pro resting on concrete plinth"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.015]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 9. Ribbed Concrete Ceiling Monochrome */}
          <div className="w-full overflow-hidden bg-[#1a1a1a]">
            <img
              src="/images/umana_mod_08b_ceiling.webp"
              alt="Monochrome architectural view of ribbed concrete ceiling geometry"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.015]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 10. Brutalist Concrete Facade Monochrome */}
          <div className="w-full overflow-hidden bg-[#1a1a1a]">
            <img
              src="/images/umana_mod_08c_facade.webp"
              alt="Monochrome architectural detail of brutalist concrete window grid facade"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.015]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 11. Mobile Stories Showcase */}
          <div className="w-full overflow-hidden bg-[#0e1b2a]">
            <img
              src="/images/umana_mod_09_mobile_stories.webp"
              alt="Three Umana Instagram Story mockups showcasing home life, thermal gradient, and family sketching"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.01]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 12. Panoramic Construction Hoarding Fence */}
          <div className={`w-full overflow-hidden ${isDark ? "bg-[#1a1d24]" : "bg-neutral-200"}`}>
            <img
              src="/images/umana_mod_10_hoarding.webp"
              alt="Umana branded construction site perimeter fence with Human Centered Architecture panels"
              className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.01]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* COLUMNA DERECHA: Información Textual (Sticky) */}
        <div className="w-full md:w-[64%] lg:w-[66%] xl:w-[67%] relative">
          <div className="md:sticky md:top-32 lg:top-36 flex flex-col gap-12 max-w-[700px]">
            <div className="flex flex-col gap-6">
              <div
                className={`text-sm font-light ${
                  isDark ? "text-[#F3F4F6]" : "text-[#111111]"
                } leading-relaxed opacity-90 select-none`}
              >
                (01)
                <div className="mt-6">
                  Project<br />
                  Overview
                </div>
              </div>

              <MaskTextReveal
                as="h2"
                className={`text-[1.75rem] sm:text-[2.25rem] lg:text-[2.75rem] font-[400] tracking-tight leading-[1.15] ${
                  isDark ? "text-[#F3F4F6]" : "text-[#111111]"
                }`}
                text="Umana's is focused on creating a warm, and people-centered brand that reflects their unique philosophy and approach to architecture and design."
              />

              <div
                className={`flex flex-col gap-6 text-[0.95rem] sm:text-[1.05rem] ${
                  isDark ? "text-[#D1D5DB]" : "text-[#444444]"
                } font-light leading-[1.6]`}
              >
                <MaskTextReveal
                  as="p"
                  delay={0.16}
                  text="The challenge lay in effectively translating their philosophy, and design approach into a visually cohesive and engaging brand identity that resonated with their target audience while maintaining a focus on people and their interactions within spaces."
                />
                <MaskTextReveal
                  as="p"
                  delay={0.24}
                  text="Our concept for Umana is based on the way that heat cameras capture the movement and behavior of people in spaces, which has allowed us to show their design approach that prioritize functionality and human interaction."
                />
              </div>
            </div>

            {/* DETAILS */}
            <div className="flex flex-col text-[0.95rem]">
              <div
                className={`py-4 border-b ${
                  isDark ? "border-white/20" : "border-black/20"
                }`}
              >
                <span className="opacity-90">(DETAILS)</span>
              </div>

              <div
                className={`flex items-center justify-between py-5 border-b ${
                  isDark ? "border-white/20" : "border-black/20"
                }`}
              >
                <span className="opacity-75">Type</span>
                <span className="opacity-95">Rebrand</span>
              </div>

              <div
                className={`flex items-center justify-between py-5 border-b ${
                  isDark ? "border-white/20" : "border-black/20"
                }`}
              >
                <span className="opacity-75">Year</span>
                <span className="opacity-95">2024</span>
              </div>

              <div
                className={`flex items-center justify-between py-5 border-b ${
                  isDark ? "border-white/20" : "border-black/20"
                }`}
              >
                <span className="opacity-75">Country</span>
                <span className="opacity-95">Perú</span>
              </div>

              <div
                className={`flex items-center justify-between py-5 border-b ${
                  isDark ? "border-white/20" : "border-black/20"
                }`}
              >
                <span className="opacity-75">Sources</span>
                <span className="opacity-95 text-right">Illustration, Graphic Design</span>
              </div>
            </div>

            {/* Editorial Narrative Continuation */}
            <div
              className={`flex flex-col gap-6 text-[0.95rem] sm:text-[1.05rem] ${
                isDark ? "text-[#D1D5DB]" : "text-[#444444]"
              } font-light leading-[1.65] pt-2 pb-16`}
            >
              <p>
                Architecture goes beyond concrete volumes and structural blueprints—it comes alive through the warmth, routines, and daily gestures of the people who inhabit each room. With that principle at the center, the visual system balances brutalist structural framing with expressive thermal gradients and friendly character illustrations.
              </p>
              <p>
                From tactile stationery, architectural tubes, and residential blueprint dossiers to digital interfaces and construction site perimeter hoardings, every touchpoint reinforces Umana&apos;s promise: human-centered architecture where home is not merely a place, it is a feeling.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
