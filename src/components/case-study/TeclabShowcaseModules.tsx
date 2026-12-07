import React from 'react';

// Geometric Teclab interlocking 'T' & 'L' icon helper
export const TeclabIsotypeIcon: React.FC<{ className?: string; color?: string }> = ({ 
  className = "w-24 h-24", 
  color = "currentColor" 
}) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M16 22 H104 L90 44 H68 V102 H46 V44 H16 Z" fill={color} />
    <path d="M68 60 L86 44 V102 H104 L86 102 Z" fill={color} opacity="0.9" />
    <polygon points="74,56 104,22 104,36 86,56" fill={color} />
  </svg>
);

// MODULE 1: HANGING SHIPPING CONTAINER CRANE HERO
export const TeclabContainerCraneModule: React.FC = () => (
  <div className="w-full overflow-hidden bg-[#0e0e0e] aspect-[1865/1187]">
    <img 
      src="/images/teclab_mod_01_container_crane.webp" 
      alt="Teclab black corrugated shipping container suspended by crane cables with fluorescent neon green branding"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);

// MODULE 2: VERTICAL URBAN STREET TOTEM LIGHTBOX
export const TeclabStreetTotemModule: React.FC = () => (
  <div className="w-full overflow-hidden bg-[#111111] aspect-[1865/1323]">
    <img 
      src="/images/teclab_mod_02_street_totem.webp" 
      alt="Vertical outdoor advertising totem poster on city street with worker hands unrolling waterproofing membrane"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);

// MODULE 3A: SOLID FLUORESCENT GREEN SQUARE WITH BLACK TECLAB ISOTYPE
export const TeclabNeonIsotypeSquareModule: React.FC = () => (
  <div className="w-full overflow-hidden bg-[#BCF125] aspect-[922/1288]">
    <img 
      src="/images/teclab_mod_03a_isotype_green.webp" 
      alt="Teclab interlocking black isotype centered on signature lime green backdrop"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);

// MODULE 3B: IPHONE APP MOCKUP RESTING ON CONCRETE SURFACE
export const TeclabIphoneScreenModule: React.FC = () => (
  <div className="w-full overflow-hidden bg-[#c8c9cc] aspect-[922/1288]">
    <img 
      src="/images/teclab_mod_03b_iphone_concrete.webp" 
      alt="iPhone resting on raw concrete featuring the Teclab app icon"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);

// MODULE 3: 50 / 50 SPLIT (NEON GREEN ISOTYPE + IPHONE APP MOCKUP)
export const TeclabBrandDuoModule: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full">
    <TeclabNeonIsotypeSquareModule />
    <TeclabIphoneScreenModule />
  </div>
);

// MODULE 4: 4-COLUMN TYPOGRAPHY & COLOR SPECIFICATION SYSTEM
export const TeclabTypeAndColorModule: React.FC = () => (
  <div className="w-full overflow-hidden bg-[#111111] aspect-[1865/1041]">
    <img 
      src="/images/teclab_mod_04_type_color.webp" 
      alt="Teclab Typography and Color System: Startup Medium, PP Neue Machina, White #FFFFFF and Green #BCF125"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);

// MODULE 5: TECHNICAL ICONOGRAPHY GRID & BLUEPRINT GRID
export const TeclabIconographyGridModule: React.FC = () => (
  <div className="w-full overflow-hidden bg-[#000000] aspect-[1865/1041]">
    <img 
      src="/images/teclab_mod_05_iconography_blueprint.webp" 
      alt="Teclab 12 technical icons and chamfered trowel architectural blueprint grid"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);

// MODULE 6: 3-COLUMN ISOMETRIC ARCHITECTURAL SYSTEMS
export const TeclabIsometricSystemModule: React.FC = () => (
  <div className="w-full overflow-hidden bg-[#111111] aspect-[1865/1041]">
    <img 
      src="/images/teclab_mod_06_isometric_systems.webp" 
      alt="Teclab isometric engineering diagrams: Demolición No Explosiva, Sellos Corta Fuegos, Reforzamiento"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);

// MODULE 7: BUSINESS CARDS ON CONCRETE (LEFT-ALIGNED IN VISUAL VIEW)
export const TeclabBusinessCardsModule: React.FC<{ fullWidth?: boolean }> = ({ fullWidth = false }) => (
  <div className={fullWidth ? "w-full overflow-hidden bg-[#111111] aspect-[1389/989]" : "w-full md:w-[74.5%] mr-auto overflow-hidden bg-[#111111] aspect-[1389/989]"}>
    <img 
      src="/images/teclab_mod_07_business_cards.webp" 
      alt="Stack of matte black Teclab business cards with neon green painted edges on concrete"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);

// MODULE 8: STATIONERY PRESENTATION FOLDER FLATLAY (RIGHT-ALIGNED IN VISUAL VIEW)
export const TeclabStationeryModule: React.FC<{ fullWidth?: boolean }> = ({ fullWidth = false }) => (
  <div className={fullWidth ? "w-full overflow-hidden bg-[#111111] aspect-[1389/989]" : "w-full md:w-[74.5%] ml-auto overflow-hidden bg-[#111111] aspect-[1389/989]"}>
    <img 
      src="/images/teclab_mod_08_stationery_folder.webp" 
      alt="Open corporate presentation folder in fluorescent lime green and matte black"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);

// MODULE 9: 3-COLUMN SOCIAL / INSTAGRAM CAROUSEL
export const TeclabSocialCarouselModule: React.FC = () => (
  <div className="w-full overflow-hidden bg-[#000000] aspect-[1865/1041]">
    <img 
      src="/images/teclab_mod_09_social_carousel.webp" 
      alt="Teclab 3-post social media Instagram showcase: Nuestros Servicios and Anclajes Estructurales"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);

// MODULE 10: WEB EXPERIENCE ON MACBOOK PRO MOCKUP
export const TeclabWebExperienceModule: React.FC = () => (
  <div className="w-full overflow-hidden bg-[#d4d4d6] aspect-[1865/1041]">
    <img 
      src="/images/teclab_mod_10_web_laptop.webp" 
      alt="Teclab web design on laptop showing Soluciones a tu Medida hero"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);

// MODULE 11: CONSTRUCTION HOARDING WILDPOSTING PANORAMIC VIEW
export const TeclabHoardingPanoramicModule: React.FC = () => (
  <div className="w-full overflow-hidden bg-[#111111] aspect-[1865/1041]">
    <img 
      src="/images/teclab_mod_11_hoarding_street.webp" 
      alt="Panoramic street construction hoarding featuring Teclab graphic identity system"
      className="w-full h-full object-cover object-center block"
      referrerPolicy="no-referrer"
    />
  </div>
);
