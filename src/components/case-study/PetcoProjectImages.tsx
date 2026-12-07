import React from 'react';

interface PetcoProjectImagesProps {
  theme?: 'dark' | 'light';
}

export const PetcoProjectImages: React.FC<PetcoProjectImagesProps> = ({ theme = 'light' }) => {
  const isDark = theme === 'dark';

  return (
    <div className="w-full flex flex-col gap-3 sm:gap-4 max-w-[1920px] mx-auto px-3 sm:px-6 md:px-8">
      
      {/* MODULE 1: TOP HERO PACKAGING (TWO YELLOW BOXES ON SKY BLUE) */}
      <section className="w-full overflow-hidden bg-[#5faee3] aspect-[1865/1187]">
        <img 
          src="/images/petco_mod_01_boxes_hero.webp" 
          alt="PETCO Cannabidol Packaging Boxes Front and Back View"
          className="w-full h-full object-cover object-center block"
          referrerPolicy="no-referrer"
        />
      </section>

      {/* MODULE 2: 2-COLUMN SPLIT (DIORAMA BOX SCENE + ILLUSTRATED DOG ON YELLOW) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full">
        <div className="w-full overflow-hidden bg-[#4fa5e6] aspect-[922/1288]">
          <img 
            src="/images/petco_mod_02a_cbd_diorama.webp" 
            alt="PETCO Cannabidol Box in Mossy Hill Diorama"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="w-full overflow-hidden bg-[#fef387] aspect-[922/1288]">
          <img 
            src="/images/petco_mod_02b_dog_yellow.webp" 
            alt="PETCO Illustrated Dog Mascot on Light Yellow"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* MODULE 3: FULL-WIDTH PANORAMIC DIORAMA (3 BOXES IN GREEN ROLLING HILLS) */}
      <section className="w-full overflow-hidden bg-[#0060df] aspect-[1846/1041]">
        <img 
          src="/images/petco_mod_03_trio_diorama.webp" 
          alt="PETCO Trio of Packaging Boxes in Miniature Green Hills Diorama"
          className="w-full h-full object-cover object-center block"
          referrerPolicy="no-referrer"
        />
      </section>

      {/* MODULE 4: 2-COLUMN SPLIT (ORGANIC DISPLAY LOGO + COLOR PALETTE SWATCHES) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full">
        <div className="w-full overflow-hidden bg-[#0071C5] aspect-[922/1288]">
          <img 
            src="/images/petco_mod_04a_logo_blue.webp" 
            alt="PETCO Organic Rounded Wordmark on Blue"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="w-full overflow-hidden bg-[#fef387] aspect-[922/1288]">
          <img 
            src="/images/petco_mod_04b_swatches.webp" 
            alt="PETCO Brand Color Palette Swatches"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* MODULE 5: FULL-WIDTH PANORAMIC DIORAMA (PETCO MOBILITY JAR IN PINK DIORAMA) */}
      <section className="w-full overflow-hidden bg-[#f26d84] aspect-[1865/1041]">
        <img 
          src="/images/petco_mod_05_mobility_diorama.webp" 
          alt="PETCO Mobility Jar in Pink Papercraft Diorama"
          className="w-full h-full object-cover object-center block"
          referrerPolicy="no-referrer"
        />
      </section>

      {/* MODULE 6: 2-COLUMN SPLIT (PACKAGING DIELINE BLUEPRINT + DROPPER BOTTLE) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full">
        <div className="w-full overflow-hidden bg-[#f26d84] aspect-[922/1288]">
          <img 
            src="/images/petco_mod_06a_dieline_cbd.webp" 
            alt="PETCO Cannabidol CBD Mobility Packaging Dieline Blueprint"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="w-full overflow-hidden bg-[#0071C5] aspect-[922/1288]">
          <img 
            src="/images/petco_mod_06b_dropper_diorama.webp" 
            alt="PETCO Green Glass CBD Dropper Bottle in Nature Diorama"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* MODULE 7: FULL-WIDTH PACKAGING LABEL BANNER (230gr MOBILITY TUB STRIP) */}
      <section className="w-full overflow-hidden bg-[#f26d84] aspect-[1865/644]">
        <img 
          src="/images/petco_mod_07_mobility_label.webp" 
          alt="PETCO Mobility 230gr Packaging Label Wraparound"
          className="w-full h-full object-cover object-center block"
          referrerPolicy="no-referrer"
        />
      </section>

      {/* MODULE 8: EDITORIAL (02) BRAND EXPERIENCE */}
      <section className="w-full px-4 sm:px-10 md:px-14 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] lg:grid-cols-[38%_1fr] gap-8 md:gap-12 items-start max-w-[1680px] mx-auto">
          
          {/* Left Column: (02) Brand Experience */}
          <div className={`text-[13px] sm:text-[14px] font-normal leading-[1.35] ${
            isDark ? 'text-white/85' : 'text-black/90'
          } select-none`}>
            <span>(02)</span>
            <div className="mt-6 sm:mt-8">
              Brand<br />
              Experience
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="flex flex-col max-w-[780px]">
            <h3 className={`text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem] font-[400] tracking-[-0.03em] leading-[1.1] ${
              isDark ? 'text-white' : 'text-black'
            }`}>
              As a part of the brand identity, Petco's illustrations showcase the natural ingredients and how they help pets transform from the inside out.
            </h3>

            <div className={`flex flex-col gap-5 text-[0.95rem] sm:text-[1.0625rem] ${
              isDark ? 'text-gray-300' : 'text-[#222222]'
            } font-light leading-[1.6] mt-8 sm:mt-10`}>
              <p>
                It’s not just about looking good; it’s about feeling great too.
              </p>
              <p>
                Petco in this nutritional and brings a positive change to the pets. It’s more than just food; it’s a lifestyle that promotes vitality and happiness for both pet owners and their furry companions. Petco - where every bite is a step towards a healthier, happier pet.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* MODULE 9: FULL-WIDTH STREET BILLBOARD MOCKUP */}
      <section className="w-full overflow-hidden bg-[#ececec] aspect-[1865/1041]">
        <img 
          src="/images/petco_mod_08_billboard.webp" 
          alt="Outdoor Building Billboard: Más guauuu en cada bocado"
          className="w-full h-full object-cover object-center block"
          referrerPolicy="no-referrer"
        />
      </section>

      {/* MODULE 10: 2-COLUMN SPLIT (GREEN DIGESTIÓN POSTER + LILAC LIFESTYLE PHOTO) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full">
        <div className="w-full overflow-hidden bg-[#79c47e] aspect-[922/1288]">
          <img 
            src="/images/petco_mod_09a_digestion_poster.webp" 
            alt="PETCO Mejor nutrición, mejor digestión campaign poster"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="w-full overflow-hidden bg-[#b7a8c6] aspect-[922/1288]">
          <img 
            src="/images/petco_mod_09b_girl_corgi.webp" 
            alt="Young woman playing with corgi dog on lilac studio backdrop"
            className="w-full h-full object-cover object-center block"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* MODULE 11: 4-COLUMN x 2-ROW SOCIAL & CAMPAIGN GRID (8 TILES) */}
      <section className="w-full overflow-hidden bg-[#b7a8c6] aspect-[1865/1143]">
        <img 
          src="/images/petco_mod_10_social_grid.webp" 
          alt="PETCO 8-Tile Social Media and Brand Campaign Grid"
          className="w-full h-full object-cover object-center block"
          referrerPolicy="no-referrer"
        />
      </section>

    </div>
  );
};
