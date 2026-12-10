import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, MoveUpRight, X } from 'lucide-react';
import type { AppView } from '../types';

export interface ProjectData {
  id: number;
  title: string;
  category: string;
  image: string;
  videoUrl?: string;
}

interface ExploreOrbitSpaceProps {
  selectedCategory: string;
  onOpenCaseStudy?: (view: AppView) => void;
  projects?: ProjectData[];
}

// Ángulos calculados matemáticamente para una elipse (rx/ry ~ 1.9) para que la distancia euclídea
// entre cada una de las 10 tarjetas adyacentes sea idéntica (~320px) y no haya aglomeraciones.
const ARC_EQUALIZED_ANGLES = [
  0.0,
  (44.2 * Math.PI) / 180,
  (75.7 * Math.PI) / 180,
  (104.3 * Math.PI) / 180,
  (135.9 * Math.PI) / 180,
  Math.PI,
  (224.2 * Math.PI) / 180,
  (255.7 * Math.PI) / 180,
  (284.3 * Math.PI) / 180,
  (315.9 * Math.PI) / 180,
];

interface IpadOrbitItem {
  id: string;
  projectTitle: string;
  category: string;
  image: string;
  ring: 'outer' | 'inner';
  aspect: number; // h / w
  sizeScale: number;
  objectPosition?: string;
}

const IPAD_VERTICAL_ORBIT_ITEMS: IpadOrbitItem[] = [
  // Anillo exterior (10 piezas)
  { id: 'ipad-umana', projectTitle: 'Umana', category: 'Brand', image: '/images/umanabyhenribarrett.webp', ring: 'outer', aspect: 0.92, sizeScale: 1.0 },
  { id: 'ipad-teclab-box', projectTitle: 'Teclab', category: 'Brand', image: '/images/teclabbyhenribarrett.webp', ring: 'outer', aspect: 1.15, sizeScale: 1.02 },
  { id: 'ipad-yummy-jacket', projectTitle: 'Yummy Delivery', category: 'Brand', image: '/images/yummy_hero.webp', ring: 'outer', aspect: 0.78, sizeScale: 1.04 },
  { id: 'ipad-heineken-sketch', projectTitle: 'Heineken Fest', category: 'Event', image: '/images/heineken_sketch_drafting.webp', ring: 'outer', aspect: 1.0, sizeScale: 0.92 },
  { id: 'ipad-heineken-ucl', projectTitle: 'Heineken Fest', category: 'Event', image: '/images/heineken_ucl_ball.webp', ring: 'outer', aspect: 0.96, sizeScale: 0.94 },
  { id: 'ipad-yummy-burger', projectTitle: 'Yummy Delivery', category: 'Brand', image: '/images/yummy_guy_burger.webp', ring: 'outer', aspect: 0.84, sizeScale: 1.0 },
  { id: 'ipad-rappi-flyer', projectTitle: 'Rappi', category: 'Event', image: '/images/rappi_holding_flyer.webp', ring: 'outer', aspect: 1.22, sizeScale: 0.88 },
  { id: 'ipad-barrett-pedestal', projectTitle: 'Barrett Session', category: 'Brand, Event', image: '/images/opt_SG_Barrett_Sessions_47bb38c5.webp', ring: 'outer', aspect: 1.1, sizeScale: 1.04, objectPosition: '72% center' },
  { id: 'ipad-heineken-bottle', projectTitle: 'Heineken Fest', category: 'Event', image: '/images/heineken_floating_bottle.webp', ring: 'outer', aspect: 1.0, sizeScale: 0.96 },
  { id: 'ipad-tacama-table', projectTitle: 'Pisco Tacama', category: 'Rebrand', image: '/images/pisco_tacama_table.webp', ring: 'outer', aspect: 0.86, sizeScale: 0.98 },
  // Anillo interior (6 piezas para llenar el centro sin hueco y mantener el cluster compacto)
  { id: 'ipad-petco-cbd', projectTitle: 'Petco', category: 'Brand', image: '/images/petco_cannabidol_box.webp', ring: 'inner', aspect: 1.0, sizeScale: 0.92 },
  { id: 'ipad-petco-mobility', projectTitle: 'Petco', category: 'Brand', image: '/images/petco_mobility_jar.webp', ring: 'inner', aspect: 1.0, sizeScale: 0.98 },
  { id: 'ipad-teclab-cards', projectTitle: 'Teclab', category: 'Brand', image: '/images/teclab_business_cards.webp', ring: 'inner', aspect: 0.92, sizeScale: 0.94 },
  { id: 'ipad-chicha-tiger', projectTitle: 'Chicha Su Mare', category: 'Brand, Event', image: '/images/chicha_su_mare_tiger_clean.webp', ring: 'inner', aspect: 1.06, sizeScale: 1.04, objectPosition: '88% 55%' },
  { id: 'ipad-heineken-star', projectTitle: 'Heineken Fest', category: 'Event', image: '/images/heineken_red_star_wall.webp', ring: 'inner', aspect: 1.18, sizeScale: 0.88 },
  { id: 'ipad-rappi-studio', projectTitle: 'Rappi', category: 'Event', image: '/images/rappi_3d_studio.webp', ring: 'inner', aspect: 1.0, sizeScale: 0.92 },
];

const IPAD_OUTER_ITEMS = IPAD_VERTICAL_ORBIT_ITEMS.filter((it) => it.ring === 'outer');
const IPAD_INNER_ITEMS = IPAD_VERTICAL_ORBIT_ITEMS.filter((it) => it.ring === 'inner');

export const ExploreOrbitSpace: React.FC<ExploreOrbitSpaceProps> = ({
  selectedCategory,
  onOpenCaseStudy,
  projects = [],
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<ProjectData | null>(null);
  const [hoveredIpadId, setHoveredIpadId] = useState<string | null>(null);
  const [selectedModalProject, setSelectedModalProject] = useState<ProjectData | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isIpadVertical, setIsIpadVertical] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const w = window.innerWidth;
    const h = window.innerHeight;
    return (w >= 700 && w <= 850) || (w >= 700 && w <= 1023 && h > w);
  });

  useEffect(() => {
    const checkIpadVertical = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setIsIpadVertical((w >= 700 && w <= 850) || (w >= 700 && w <= 1023 && h > w));
    };
    checkIpadVertical();
    window.addEventListener('resize', checkIpadVertical);
    return () => window.removeEventListener('resize', checkIpadVertical);
  }, []);

  const angleOffsetRef = useRef(0);
  const mousePosRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const cardElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ipadCardElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const lastCardClickTimeRef = useRef(0);

  const dragInfoRef = useRef<{
    startX: number;
    startY: number;
    startAngle: number;
    hasMoved: boolean;
    pointerId: number;
    clickedProject: ProjectData | null;
  } | null>(null);

  // Filtro coherente con la vista Grid
  const isMatch = (card: { category: string }) => {
    if (!selectedCategory || selectedCategory.startsWith('All Projects')) return true;
    if (selectedCategory.startsWith('Branding')) return card.category.toLowerCase().includes('brand');
    if (selectedCategory.startsWith('Event')) return card.category.toLowerCase().includes('event');
    if (selectedCategory.startsWith('Rebrand')) return card.category.toLowerCase().includes('rebrand');
    if (selectedCategory.startsWith('Campaign')) return card.category.toLowerCase().includes('campaign');
    if (selectedCategory.startsWith('Digital')) return card.category.toLowerCase().includes('digital');
    return true;
  };

  const handleCardClick = (project: ProjectData) => {
    const now = Date.now();
    if (now - lastCardClickTimeRef.current < 400) return;
    lastCardClickTimeRef.current = now;

    const titleLower = project.title.toLowerCase();
    const isUmana = titleLower.includes('umana');
    const isRappi = titleLower.includes('rappi');
    const isPetco = titleLower.includes('petco');
    const isYummy = titleLower.includes('yummy');
    const isBarrett = titleLower.includes('barrett') || titleLower.includes('session');
    const isHeineken = titleLower.includes('heineken');
    const isTeclab = titleLower.includes('teclab');
    const isChicha = titleLower.includes('chicha');

    if (isUmana && onOpenCaseStudy) {
      onOpenCaseStudy('case-study-umana');
    } else if (isRappi && onOpenCaseStudy) {
      onOpenCaseStudy('case-study-rappi');
    } else if (isPetco && onOpenCaseStudy) {
      onOpenCaseStudy('case-study-petco');
    } else if (isYummy && onOpenCaseStudy) {
      onOpenCaseStudy('case-study-yummy');
    } else if (isBarrett && onOpenCaseStudy) {
      onOpenCaseStudy('case-study-barrett-sessions');
    } else if (isHeineken && onOpenCaseStudy) {
      onOpenCaseStudy('case-study-heineken-fest');
    } else if (isTeclab && onOpenCaseStudy) {
      onOpenCaseStudy('case-study-teclab');
    } else if (isChicha && onOpenCaseStudy) {
      onOpenCaseStudy('case-study-chicha-su-mare');
    } else {
      setSelectedModalProject(project);
    }
  };

  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const loop = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      // Parallax suave al mover el ratón
      mousePosRef.current.x += (mousePosRef.current.targetX - mousePosRef.current.x) * 0.04;
      mousePosRef.current.y += (mousePosRef.current.targetY - mousePosRef.current.y) * 0.04;

      // Avance orbital continuo si no está en pausa ni arrastrando
      if (!isPaused && !dragInfoRef.current?.hasMoved) {
        angleOffsetRef.current += (isIpadVertical ? 0.06 : 0.075) * dt;
      }

      const container = containerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        const cx = rect.width / 2;
        const cy = rect.height / 2;

        if (isIpadVertical) {
          // ÓRBITA COMPACTA Y CENTRADA PARA IPAD VERTICAL (sin tocar bordes / nunca a sangre)
          const baseCardW = Math.min(Math.max(rect.width * 0.132, 92), 116);
          const safeHalfW = Math.min(rect.width / 2 - 82, 275);
          const rxOuter = Math.max(safeHalfW - baseCardW * 0.56, 130);
          const ryOuter = Math.min(rect.height * 0.285, 148);
          const rxInner = rxOuter * 0.47;
          const ryInner = ryOuter * 0.45;

          let outerIdx = 0;
          let innerIdx = 0;

          IPAD_VERTICAL_ORBIT_ITEMS.forEach((item, i) => {
            const el = ipadCardElementsRef.current[i];
            const isOuter = item.ring === 'outer';
            const ringCount = isOuter ? IPAD_OUTER_ITEMS.length : IPAD_INNER_ITEMS.length;
            const ringPosIdx = isOuter ? outerIdx++ : innerIdx++;
            if (!el) return;

            const w = baseCardW * item.sizeScale;
            const h = w * item.aspect;

            const baseAngle =
              (ringPosIdx / ringCount) * Math.PI * 2 + (isOuter ? -0.35 : 0.35);
            const speedMult = isOuter ? 1 : -0.75;
            const cardAngle = baseAngle + angleOffsetRef.current * speedMult;

            const rx = isOuter ? rxOuter : rxInner;
            const ry = isOuter ? ryOuter : ryInner;

            const parallaxAmp = isOuter ? 8 : 5;
            const x = cx + Math.cos(cardAngle) * rx + mousePosRef.current.x * parallaxAmp;
            const y = cy + Math.sin(cardAngle) * ry + mousePosRef.current.y * (parallaxAmp * 0.75);

            const isHovered = hoveredIpadId === item.id;
            const scale = isHovered ? 1.08 : 1;

            el.style.width = `${w}px`;
            el.style.height = `${h}px`;
            el.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0) scale(${scale})`;
            el.style.zIndex = isHovered
              ? '90'
              : `${isOuter ? Math.round(20 + Math.sin(cardAngle) * 10) : Math.round(35 + Math.sin(cardAngle) * 10)}`;
          });
        } else {
          // ÓRBITA ORIGINAL (DESKTOP Y MOBILE — INTACTA)
          const scaleFactor = Math.min(Math.max((rect.width - 60) / 1400, 0.48), 0.95);
          const rx = 660 * scaleFactor;
          const ry = 340 * scaleFactor;

          const isMobile = rect.width < 768;
          const baseW = isMobile ? 140 : 190;
          const w = baseW * Math.min(Math.max(rect.width / 1300, 0.82), 1.05);
          const h = w * 1.25;

          projects.forEach((card, i) => {
            const el = cardElementsRef.current[i];
            if (!el) return;

            const baseAngle = ARC_EQUALIZED_ANGLES[i % ARC_EQUALIZED_ANGLES.length];
            const cardAngle = baseAngle + angleOffsetRef.current;

            const depthOffset = 0.9 + (i % 2) * 0.15;
            const x = cx + Math.cos(cardAngle) * rx + mousePosRef.current.x * (depthOffset * 22);
            const y = cy + Math.sin(cardAngle) * ry + mousePosRef.current.y * (depthOffset * 15);

            const tilt = i % 2 === 0 ? 1.5 : -1.5;
            const currentTilt = tilt + Math.sin(time * 0.0012 + i) * 1.2;
            const depthScale = (1 + Math.sin(cardAngle) * 0.06) * (isMobile ? 0.85 : 1);

            if (hoveredProject?.id === card.id) {
              el.style.width = `${w}px`;
              el.style.height = `${h}px`;
              el.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0) rotate(0deg) scale(${depthScale * 1.08})`;
              el.style.zIndex = '90';
            } else {
              el.style.width = `${w}px`;
              el.style.height = `${h}px`;
              el.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0) rotate(${currentTilt}deg) scale(${depthScale})`;
              el.style.zIndex = `${Math.round(30 + Math.sin(cardAngle) * 20)}`;
            }
          });
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPaused, hoveredProject, hoveredIpadId, projects, isIpadVertical]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;

    const cardEl = (e.target as HTMLElement).closest('[data-project-id]');
    let clickedProj: ProjectData | null = null;
    if (cardEl) {
      const projId = Number(cardEl.getAttribute('data-project-id'));
      const projTitle = cardEl.getAttribute('data-project-title');
      clickedProj =
        projects.find((p) => p.id === projId) ||
        (projTitle ? projects.find((p) => p.title.toLowerCase() === projTitle.toLowerCase()) : null) ||
        null;
    }

    dragInfoRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startAngle: angleOffsetRef.current,
      hasMoved: false,
      pointerId: e.pointerId,
      clickedProject: clickedProj,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mousePosRef.current.targetX = normX;
      mousePosRef.current.targetY = normY;
    }

    const drag = dragInfoRef.current;
    if (!drag) return;

    const deltaX = e.clientX - drag.startX;
    const deltaY = e.clientY - drag.startY;
    const dist = Math.hypot(deltaX, deltaY);

    if (dist > 6) {
      if (!drag.hasMoved) {
        drag.hasMoved = true;
        setIsDragging(true);
        try {
          containerRef.current?.setPointerCapture(drag.pointerId);
        } catch {}
      }
      angleOffsetRef.current = drag.startAngle + deltaX * 0.0035;
    }
  };

  const handlePointerUp = () => {
    const drag = dragInfoRef.current;
    if (drag) {
      if (drag.hasMoved) {
        try {
          containerRef.current?.releasePointerCapture(drag.pointerId);
        } catch {}
      } else if (drag.clickedProject) {
        handleCardClick(drag.clickedProject);
      }
      dragInfoRef.current = null;
    }
    setIsDragging(false);
  };

  return (
    <div className="w-full relative bg-white overflow-hidden py-4 select-none">
      {isIpadVertical ? (
        /* ÓRBITA CENTRADA Y CONTENIDA EXCLUSIVA PARA VISTA IPAD VERTICAL */
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`w-full relative h-[520px] mt-4 mb-6 overflow-hidden ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {IPAD_VERTICAL_ORBIT_ITEMS.map((item, idx) => {
            const matched = isMatch(item);
            const linkedProject =
              projects.find((p) => p.title.toLowerCase() === item.projectTitle.toLowerCase()) || {
                id: 900 + idx,
                title: item.projectTitle,
                category: item.category,
                image: item.image,
              };

            return (
              <div
                key={item.id}
                data-project-id={linkedProject.id}
                data-project-title={linkedProject.title}
                ref={(el) => {
                  ipadCardElementsRef.current[idx] = el;
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardClick(linkedProject);
                }}
                onMouseEnter={() => setHoveredIpadId(item.id)}
                onMouseLeave={() => setHoveredIpadId(null)}
                className={`absolute top-0 left-0 will-change-transform cursor-pointer transition-opacity duration-500 ${
                  matched ? 'opacity-100' : 'opacity-20 grayscale'
                }`}
                style={{
                  width: '98px',
                  height: '98px',
                }}
              >
                <div className="w-full h-full relative overflow-hidden bg-[#ececec] shadow-[0_6px_20px_rgba(0,0,0,0.08)]">
                  <img
                    src={item.image}
                    alt={item.projectTitle}
                    draggable={false}
                    decoding="async"
                    style={{
                      objectPosition: item.objectPosition || 'center center',
                    }}
                    className="w-full h-full object-cover pointer-events-none select-none"
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* CANVAS PRINCIPAL ORBITAL (DESKTOP Y MOBILE) */
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`w-full relative h-[780px] sm:h-[880px] md:h-[960px] lg:h-[1020px] overflow-hidden ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
        {/* CONTROLES SUPERIORES FLOTANTES */}
        <div className="absolute top-4 right-6 sm:right-10 flex items-center gap-3.5 z-40 pointer-events-auto">
          <span className="hidden sm:inline-block text-[11px] font-semibold tracking-wider uppercase text-black/40">
            (ARRASTRA PARA ROTAR • HAZ HOVER O CLIC PARA EXPLORAR)
          </span>
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-gray-200 text-black text-[11px] font-bold tracking-wider uppercase shadow-sm hover:bg-black hover:text-white transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
            title={isPaused ? 'Reanudar órbita' : 'Pausar órbita'}
          >
            {isPaused ? <Play className="w-3 h-3 fill-current" /> : <Pause className="w-3 h-3 fill-current" />}
            <span>{isPaused ? 'Reanudar' : 'Pausar'}</span>
          </button>
        </div>

        {/* TARJETAS ORBITANTES VINCULADAS EXACTAMENTE A GRID */}
        {projects.map((project, idx) => {
          const matched = isMatch(project);
          const isUmana = project.title.toLowerCase().includes('umana');
          const isRappi = project.title.toLowerCase().includes('rappi');

          return (
            <div
              key={project.id}
              data-project-id={project.id}
              ref={(el) => {
                cardElementsRef.current[idx] = el;
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick(project);
              }}
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
              className={`absolute top-0 left-0 will-change-transform group cursor-pointer transition-opacity duration-500 ${
                matched ? 'opacity-100' : 'opacity-20 grayscale'
              }`}
              style={{
                width: '190px',
                height: '237.5px', // Aspect ratio 4:5
              }}
            >
              <div
                className={`w-full h-full relative overflow-hidden bg-[#e4e4e4] shadow-[0_8px_30px_rgba(0,0,0,0.08)] border transition-all duration-300 rounded-[3px] ${
                  isUmana
                    ? 'border-emerald-500/40 group-hover:border-emerald-500 group-hover:shadow-[0_25px_50px_rgba(16,185,129,0.22)]'
                    : isRappi
                    ? 'border-[#FF553E]/50 group-hover:border-[#FF553E] group-hover:shadow-[0_25px_50px_rgba(255,85,62,0.25)]'
                    : 'border-black/10 group-hover:border-black/30 group-hover:shadow-[0_25px_50px_rgba(0,0,0,0.22)]'
                }`}
              >
                {project.videoUrl ? (
                  <div className="w-full h-full relative overflow-hidden pointer-events-none bg-black">
                    <iframe
                      src={project.videoUrl}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] min-w-full min-h-full pointer-events-none"
                      style={{ border: 'none' }}
                      allow="autoplay; fullscreen; picture-in-picture"
                      title={project.title}
                    />
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    draggable={false}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none select-none"
                  />
                )}

                {/* Badge visible para casos de estudio */}
                {isUmana && (
                  <div className="absolute top-2.5 left-2.5 z-20 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-emerald-400/40 text-white text-[9px] font-bold tracking-widest uppercase flex items-center gap-1.5 shadow-md pointer-events-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Case Study
                  </div>
                )}
                {isRappi && (
                  <div className="absolute top-2.5 left-2.5 z-20 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#FF553E]/50 text-white text-[9px] font-bold tracking-widest uppercase flex items-center gap-1.5 shadow-md pointer-events-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF553E] animate-pulse" />
                    Case Study
                  </div>
                )}

                {/* Overlay de información al hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white pointer-events-none">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-white/75">{project.category}</span>
                  <span className="text-base font-semibold leading-tight line-clamp-1 mt-0.5">{project.title}</span>
                  {isUmana ? (
                    <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-400 tracking-wide">
                      <span>Ver caso de estudio</span>
                      <MoveUpRight className="w-3 h-3 stroke-[2.5]" />
                    </div>
                  ) : isRappi ? (
                    <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#FF553E] tracking-wide">
                      <span>Ver caso de estudio</span>
                      <MoveUpRight className="w-3 h-3 stroke-[2.5]" />
                    </div>
                  ) : (
                    <span className="text-[10px] text-white/60 tracking-wide mt-1">Clic para ver detalle</span>
                  )}
                </div>

                {/* Badge icono superior */}
                <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <MoveUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
              </div>
            </div>
          );
        })}
        </div>
      )}

      {/* MODAL DETALLE AL HACER CLIC EN PROYECTO */}
      {selectedModalProject && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedModalProject(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-gray-100">
              {selectedModalProject.videoUrl ? (
                <div className="w-full h-full relative overflow-hidden bg-black">
                  <iframe
                    src={selectedModalProject.videoUrl}
                    className="w-full h-full pointer-events-none"
                    style={{ border: 'none' }}
                    allow="autoplay; fullscreen; picture-in-picture"
                    title={selectedModalProject.title}
                  />
                </div>
              ) : (
                <img src={selectedModalProject.image} alt={selectedModalProject.title} className="w-full h-full object-cover" />
              )}
              <button
                onClick={() => setSelectedModalProject(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
                title="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{selectedModalProject.category}</span>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-black mt-1">{selectedModalProject.title}</h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-2">Henri Barrett® Selected Project • Vista Explore Orbit</p>
              </div>
              <div className="flex items-center gap-3">
                {selectedModalProject.title.toLowerCase().includes('umana') && onOpenCaseStudy && (
                  <button
                    onClick={() => {
                      setSelectedModalProject(null);
                      onOpenCaseStudy('case-study-umana');
                    }}
                    className="px-6 py-2.5 bg-black text-white text-xs uppercase tracking-widest font-bold rounded-full hover:bg-neutral-800 transition-colors cursor-pointer self-start sm:self-auto flex items-center gap-2"
                  >
                    Ver caso de estudio →
                  </button>
                )}
                {selectedModalProject.title.toLowerCase().includes('rappi') && onOpenCaseStudy && (
                  <button
                    onClick={() => {
                      setSelectedModalProject(null);
                      onOpenCaseStudy('case-study-rappi');
                    }}
                    className="px-6 py-2.5 bg-[#FF553E] text-white text-xs uppercase tracking-widest font-bold rounded-full hover:bg-[#e04430] transition-colors cursor-pointer self-start sm:self-auto flex items-center gap-2"
                  >
                    Ver caso de estudio →
                  </button>
                )}
                {selectedModalProject.title.toLowerCase().includes('petco') && onOpenCaseStudy && (
                  <button
                    onClick={() => {
                      setSelectedModalProject(null);
                      onOpenCaseStudy('case-study-petco');
                    }}
                    className="px-6 py-2.5 bg-black text-white text-xs uppercase tracking-widest font-bold rounded-full hover:bg-neutral-800 transition-colors cursor-pointer self-start sm:self-auto flex items-center gap-2"
                  >
                    Ver caso de estudio →
                  </button>
                )}
                {selectedModalProject.title.toLowerCase().includes('yummy') && onOpenCaseStudy && (
                  <button
                    onClick={() => {
                      setSelectedModalProject(null);
                      onOpenCaseStudy('case-study-yummy');
                    }}
                    className="px-6 py-2.5 bg-black text-white text-xs uppercase tracking-widest font-bold rounded-full hover:bg-neutral-800 transition-colors cursor-pointer self-start sm:self-auto flex items-center gap-2"
                  >
                    Ver caso de estudio →
                  </button>
                )}
                <button
                  onClick={() => setSelectedModalProject(null)}
                  className="px-6 py-2.5 bg-black text-white text-xs uppercase tracking-widest font-bold rounded-full hover:bg-gray-800 transition-colors cursor-pointer self-start sm:self-auto"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
