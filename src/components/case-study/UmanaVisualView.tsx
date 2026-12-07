import React from 'react';

interface UmanaVisualViewProps {
  theme?: "dark" | "light";
}

export const UmanaVisualView: React.FC<UmanaVisualViewProps> = ({ theme = "dark" }) => {
  const isDark = theme === "dark";

  return (
    <div
      className={`w-full transition-colors duration-500 ${
        isDark ? "bg-[#111111] text-[#F3F4F6]" : "bg-[#f5f5f5] text-[#111111]"
      } pb-20 sm:pb-28 pt-28 sm:pt-36`}
    >
      {/* TEXT OVERVIEW BLOCK */}
      <section className="w-full px-6 sm:px-10 md:px-14 lg:px-20 pb-20 sm:pb-28 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] lg:grid-cols-[200px_1fr] gap-8 md:gap-14 lg:gap-20">
          {/* Left Column (01) */}
          <div className="text-sm font-light leading-relaxed opacity-90 mt-2 select-none">
            (01)
            <div className="mt-8 sm:mt-10">
              Project<br />
              Overview
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-10 lg:gap-14">
            <h2
              className={`text-[2rem] sm:text-[2.5rem] lg:text-[3.25rem] font-[400] tracking-tight leading-[1.1] max-w-[1050px] ${
                isDark ? "text-[#F3F4F6]" : "text-[#111111]"
              }`}
            >
              Umana's is focused on creating a warm, and people-centered brand that reflects their unique philosophy and approach to architecture and design.
            </h2>

            <div
              className={`flex flex-col gap-6 text-[0.95rem] sm:text-[1.05rem] ${
                isDark ? "text-[#D1D5DB]" : "text-[#444444]"
              } font-light leading-[1.6] max-w-[800px]`}
            >
              <p>
                The challenge lay in effectively translating their philosophy, and design approach into a visually cohesive and engaging brand identity that resonated with their target audience while maintaining a focus on people and their interactions within spaces.
              </p>
              <p>
                Our concept for Umana is based on the way that heat cameras capture the movement and behavior of people in spaces, which has allowed us to show their design approach that prioritize functionality and human interaction.
              </p>
            </div>

            {/* Details Table */}
            <div className="flex flex-col text-[0.95rem] max-w-[800px] mt-4">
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
                <span className="opacity-95 text-right">Graphic Design, Social Media</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOWCASE PHOTO GRID MODULES (10 Rows below Project Overview) */}
      <section className="w-full max-w-[1920px] mx-auto flex flex-col gap-4 sm:gap-5 px-4 sm:px-7">
        {/* ROW 1: Inset 2 Columns (Architectural Geometric Panel + Human Centered Architecture Concrete Block) */}
        <div className="w-full px-0 sm:px-8 md:px-14 lg:px-24 pb-8 sm:pb-14">
          <div className="grid grid-cols-1 md:grid-cols-[750fr_927fr] gap-5 sm:gap-8 lg:gap-11 items-start">
            <div className={`w-full overflow-hidden ${isDark ? "bg-black" : "bg-neutral-900"}`}>
              <img
                src="/images/umana_mod_01a_panel.webp"
                alt="Umana geometric architectural wall composition"
                className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.015]"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className={`w-full overflow-hidden ${isDark ? "bg-black" : "bg-neutral-900"}`}>
              <img
                src="/images/umana_mod_01b_human_centered.webp"
                alt="Human Centered Architecture brand card leaning against rough concrete block"
                className="w-full h-auto block object-cover transition-transform duration-700 hover:scale-[1.015]"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* ROW 2: Full Width Thermal Gradient Banner */}
        <div className={`w-full aspect-[1865/1041] overflow-hidden ${isDark ? "bg-[#0e172a]" : "bg-neutral-200"}`}>
          <img
            src="/images/umana_mod_02_gradient.webp"
            alt="Umana thermal heat-map brand color gradient"
            className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.01]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* ROW 3: 2 Equal Columns (Business Cards on Concrete + Stepped Outline on Thermal Gradient) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 w-full">
          <div className={`w-full aspect-[922/1288] overflow-hidden ${isDark ? "bg-[#1a1a1a]" : "bg-neutral-200"}`}>
            <img
              src="/images/umana_mod_03a_cards.webp"
              alt="Nicolás La Rosa Founder and Director business cards stack on sunlit concrete"
              className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.015]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className={`w-full aspect-[922/1288] overflow-hidden ${isDark ? "bg-[#131e3a]" : "bg-neutral-200"}`}>
            <img
              src="/images/umana_mod_03b_frame_gradient.webp"
              alt="Umana stepped spatial outline over cyan-violet thermal gradient"
              className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.015]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* ROW 4: Full Width Overhead Stationery & Mailer Flatlay */}
        <div className={`w-full aspect-[1865/1323] overflow-hidden ${isDark ? "bg-[#1a1d24]" : "bg-neutral-200"}`}>
          <img
            src="/images/umana_mod_04_stationery.webp"
            alt="Umana corporate stationery flatlay with Dear Client letterhead, dark blue mailer, and ruler"
            className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.01]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* ROW 5: Full Width Purple Architectural Tube & Floorplan */}
        <div className={`w-full aspect-[1865/1041] overflow-hidden ${isDark ? "bg-[#9c9c9e]" : "bg-neutral-300"}`}>
          <img
            src="/images/umana_mod_05_tube_blueprints.webp"
            alt="Umana purple architectural plan tube resting on studio floorplan blueprint"
            className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.01]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* ROW 6: Full Width Three Illustrated Characters */}
        <div className="w-full aspect-[1865/1323] overflow-hidden bg-[#d1d1d3]">
          <img
            src="/images/umana_mod_06_characters.webp"
            alt="Three Umana illustrated navy characters framing, standing, and measuring space"
            className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.01]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* ROW 7: Full Width Pedro's Home Blueprint Sheet */}
        <div className="w-full aspect-[1865/1323] overflow-hidden bg-[#0a101d]">
          <img
            src="/images/umana_mod_07_pedros_home.webp"
            alt="Pedro's Home architectural residential floorplan sheet on dark studio table"
            className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.01]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* ROW 8: Inset Asymmetric 2 Columns (Left: MacBook on Concrete Plinth, Right: Stacked Concrete Ceiling & Facade) */}
        <div className="w-full px-0 sm:px-8 md:px-14 lg:px-24 py-8 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-[976fr_705fr] gap-5 sm:gap-8 lg:gap-10 items-stretch">
            <div className="w-full aspect-[976/973] md:aspect-auto md:h-full overflow-hidden bg-[#080d17]">
              <img
                src="/images/umana_mod_08a_macbook.webp"
                alt="Umana web experience displayed on MacBook Pro resting on concrete plinth"
                className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.015]"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-rows-[343fr_609fr] gap-4 sm:gap-5 h-full">
              <div className="w-full aspect-[705/343] md:aspect-auto md:h-full overflow-hidden bg-[#1a1a1a]">
                <img
                  src="/images/umana_mod_08b_ceiling.webp"
                  alt="Monochrome architectural view of ribbed concrete ceiling geometry"
                  className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.015]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full aspect-[705/609] md:aspect-auto md:h-full overflow-hidden bg-[#1a1a1a]">
                <img
                  src="/images/umana_mod_08c_facade.webp"
                  alt="Monochrome architectural detail of brutalist concrete window grid facade"
                  className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.015]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ROW 9: Full Width Mobile Stories Showcase */}
        <div className="w-full aspect-[1865/1041] overflow-hidden bg-[#0e1b2a]">
          <img
            src="/images/umana_mod_09_mobile_stories.webp"
            alt="Three Umana Instagram Story mockups showcasing home life, thermal gradient, and family sketching"
            className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.01]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* ROW 10: Full Width Panoramic Construction Hoarding Fence */}
        <div className={`w-full aspect-[1865/1041] overflow-hidden ${isDark ? "bg-[#1a1d24]" : "bg-neutral-200"}`}>
          <img
            src="/images/umana_mod_10_hoarding.webp"
            alt="Umana branded construction site perimeter fence with Human Centered Architecture panels"
            className="w-full h-full block object-cover transition-transform duration-700 hover:scale-[1.01]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>
    </div>
  );
};
