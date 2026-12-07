interface RgbaLayer {
  r: number;
  g: number;
  b: number;
  a: number;
}

const SAMPLE_CANVAS_SIZE = 32;
const imageCanvasCache = new Map<
  string,
  { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } | 'blocked'
>();
const pendingCorsProbes = new Set<string>();

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'LINK',
  'META',
  'NOSCRIPT',
  'SVG',
  'PATH',
  'CIRCLE',
  'RECT',
  'LINE',
  'POLYGON',
  'SPAN',
  'P',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'A',
  'BUTTON',
  'LABEL',
  'UL',
  'OL',
  'LI',
]);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const getRelativeLuminance = (r: number, g: number, b: number): number => {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
};

const parseRgbaString = (value: string): RgbaLayer | null => {
  if (!value || value === 'transparent' || value === 'none') return null;
  const match = value.match(
    /rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i
  );
  if (!match) return null;
  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);
  const a = match[4] !== undefined ? Number(match[4]) : 1;
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b) || Number.isNaN(a)) return null;
  if (a <= 0.02) return null;
  return { r, g, b, a: clamp01(a) };
};

const parseGradientAverage = (bgImage: string): RgbaLayer | null => {
  if (!bgImage || bgImage === 'none' || !bgImage.includes('gradient(')) return null;
  const matches = bgImage.matchAll(
    /rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/gi
  );
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let sumA = 0;
  let count = 0;

  for (const m of matches) {
    const r = Number(m[1]);
    const g = Number(m[2]);
    const b = Number(m[3]);
    const a = m[4] !== undefined ? Number(m[4]) : 1;
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b) && !Number.isNaN(a)) {
      sumR += r * a;
      sumG += g * a;
      sumB += b * a;
      sumA += a;
      count++;
    }
  }

  if (count === 0) return null;
  const avgA = sumA / count;
  if (avgA <= 0.03) return null;
  return {
    r: sumR / sumA,
    g: sumG / sumA,
    b: sumB / sumA,
    a: clamp01(avgA),
  };
};

const parseLengthToken = (token: string, refSize: number): number => {
  const trimmed = token.trim();
  if (trimmed.endsWith('%')) {
    return (parseFloat(trimmed) / 100) * refSize;
  }
  if (trimmed.endsWith('vh')) {
    return (parseFloat(trimmed) / 100) * window.innerHeight;
  }
  if (trimmed.endsWith('vw')) {
    return (parseFloat(trimmed) / 100) * window.innerWidth;
  }
  return parseFloat(trimmed) || 0;
};

const isPointInsideClipPath = (
  clipPath: string,
  rect: DOMRect,
  x: number,
  y: number
): boolean => {
  if (!clipPath || clipPath === 'none') return true;
  if (!clipPath.startsWith('inset(')) return true;

  const inner = clipPath.slice(6, clipPath.lastIndexOf(')')).split('round')[0].trim();
  const parts = inner.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return true;

  const topTok = parts[0];
  const rightTok = parts[1] ?? parts[0];
  const bottomTok = parts[2] ?? parts[0];
  const leftTok = parts[3] ?? parts[1] ?? parts[0];

  const topInset = parseLengthToken(topTok, rect.height);
  const rightInset = parseLengthToken(rightTok, rect.width);
  const bottomInset = parseLengthToken(bottomTok, rect.height);
  const leftInset = parseLengthToken(leftTok, rect.width);

  const clipLeft = rect.left + leftInset;
  const clipRight = rect.right - rightInset;
  const clipTop = rect.top + topInset;
  const clipBottom = rect.bottom - bottomInset;

  if (clipLeft >= clipRight || clipTop >= clipBottom) return false;
  return x >= clipLeft && x <= clipRight && y >= clipTop && y <= clipBottom;
};

const getOrCacheImageCanvas = (
  img: HTMLImageElement,
  onReady?: () => void
): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } | null => {
  const src = img.currentSrc || img.src;
  if (!src) return null;

  const cached = imageCanvasCache.get(src);
  if (cached === 'blocked') return null;
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = SAMPLE_CANVAS_SIZE;
  canvas.height = SAMPLE_CANVAS_SIZE;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    imageCanvasCache.set(src, 'blocked');
    return null;
  }

  try {
    ctx.drawImage(img, 0, 0, SAMPLE_CANVAS_SIZE, SAMPLE_CANVAS_SIZE);
    ctx.getImageData(0, 0, 1, 1);
    const entry = { canvas, ctx };
    imageCanvasCache.set(src, entry);
    return entry;
  } catch {
    imageCanvasCache.set(src, 'blocked');

    // Attempt a silent CORS-enabled background probe once for cross-origin images
    if (/^https?:\/\//i.test(src) && !pendingCorsProbes.has(src)) {
      pendingCorsProbes.add(src);
      const probe = new Image();
      probe.crossOrigin = 'anonymous';
      probe.onload = () => {
        try {
          const pCanvas = document.createElement('canvas');
          pCanvas.width = SAMPLE_CANVAS_SIZE;
          pCanvas.height = SAMPLE_CANVAS_SIZE;
          const pCtx = pCanvas.getContext('2d', { willReadFrequently: true });
          if (pCtx) {
            pCtx.drawImage(probe, 0, 0, SAMPLE_CANVAS_SIZE, SAMPLE_CANVAS_SIZE);
            pCtx.getImageData(0, 0, 1, 1);
            imageCanvasCache.set(src, { canvas: pCanvas, ctx: pCtx });
            onReady?.();
          }
        } catch {
          // Cross-origin server does not allow CORS pixel reads
        }
      };
      probe.onerror = () => {};
      probe.src = src;
    }

    return null;
  }
};

const sampleImagePixelAt = (
  img: HTMLImageElement,
  style: CSSStyleDeclaration,
  x: number,
  y: number,
  opacity: number,
  onAsyncReady?: () => void
): RgbaLayer | null => {
  if (!img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) return null;

  const entry = getOrCacheImageCanvas(img, onAsyncReady);
  if (!entry) return null;

  const rect = img.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;

  let u = (x - rect.left) / rect.width;
  let v = (y - rect.top) / rect.height;

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = rect.width / rect.height;

  if (style.objectFit === 'cover') {
    if (imgRatio > boxRatio) {
      const scale = boxRatio / imgRatio;
      u = 0.5 + (u - 0.5) * scale;
    } else {
      const scale = imgRatio / boxRatio;
      v = 0.5 + (v - 0.5) * scale;
    }
  }

  const px = Math.max(0, Math.min(SAMPLE_CANVAS_SIZE - 1, Math.floor(u * SAMPLE_CANVAS_SIZE)));
  const py = Math.max(0, Math.min(SAMPLE_CANVAS_SIZE - 1, Math.floor(v * SAMPLE_CANVAS_SIZE)));

  try {
    const pixel = entry.ctx.getImageData(px, py, 1, 1).data;
    const a = (pixel[3] / 255) * opacity;
    if (a <= 0.02) return null;
    return { r: pixel[0], g: pixel[1], b: pixel[2], a: clamp01(a) };
  } catch {
    return null;
  }
};

const getEffectiveZIndex = (el: HTMLElement, style: CSSStyleDeclaration): number => {
  if (style.position === 'static') return 0;
  const parsed = parseInt(style.zIndex, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
};

const collectLayersAtPoint = (
  el: HTMLElement,
  navEl: HTMLElement,
  x: number,
  y: number,
  inheritedOpacity: number,
  layers: RgbaLayer[],
  onAsyncReady?: () => void
) => {
  if (el === navEl || navEl.contains(el)) return;
  if (
    el.id === 'selected-works-custom-cursor' ||
    el.id === 'praise-carousel-custom-cursor'
  ) {
    return;
  }

  const tag = el.tagName;
  if (SKIP_TAGS.has(tag)) return;

  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden') return;

  const localOpacity = parseFloat(style.opacity || '1');
  const cumulativeOpacity = inheritedOpacity * (Number.isNaN(localOpacity) ? 1 : localOpacity);
  if (cumulativeOpacity <= 0.02) return;

  if (style.position === 'fixed') {
    const z = parseInt(style.zIndex || '0', 10);
    if (!Number.isNaN(z) && z >= 50) return;
  }

  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;

  const containsPoint =
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;

  if (!containsPoint && style.overflow !== 'visible' && style.overflowY !== 'visible') {
    return;
  }

  if (containsPoint && !isPointInsideClipPath(style.clipPath, rect, x, y)) {
    return;
  }

  if (containsPoint) {
    if (tag === 'IMG') {
      const img = el as HTMLImageElement;
      const sampled = sampleImagePixelAt(img, style, x, y, cumulativeOpacity, onAsyncReady);
      if (sampled) {
        layers.push(sampled);
      } else if (img.complete && img.naturalWidth > 0) {
        // Cross-origin image without CORS pixel access: honor showcase header's white typography intent
        const header = img.closest('header');
        if (header) {
          const headerText = parseRgbaString(window.getComputedStyle(header).color);
          if (headerText && getRelativeLuminance(headerText.r, headerText.g, headerText.b) > 0.7) {
            layers.push({ r: 22, g: 22, b: 26, a: clamp01(0.92 * cumulativeOpacity) });
          }
        }
      }
    } else if (tag === 'IFRAME') {
      layers.push({ r: 14, g: 14, b: 16, a: clamp01(0.95 * cumulativeOpacity) });
    } else if (tag === 'VIDEO') {
      layers.push({ r: 16, g: 16, b: 18, a: clamp01(0.92 * cumulativeOpacity) });
    } else {
      const bgColor = parseRgbaString(style.backgroundColor);
      if (bgColor) {
        layers.push({
          r: bgColor.r,
          g: bgColor.g,
          b: bgColor.b,
          a: clamp01(bgColor.a * cumulativeOpacity),
        });
      }
      const bgGrad = parseGradientAverage(style.backgroundImage);
      if (bgGrad) {
        layers.push({
          r: bgGrad.r,
          g: bgGrad.g,
          b: bgGrad.b,
          a: clamp01(bgGrad.a * cumulativeOpacity),
        });
      }
    }
  }

  const children = el.children;
  if (children.length === 0) return;

  if (children.length === 1) {
    const child = children[0];
    if (child instanceof HTMLElement) {
      collectLayersAtPoint(child, navEl, x, y, cumulativeOpacity, layers, onAsyncReady);
    }
    return;
  }

  // Paint order: sort child elements by effective z-index while preserving DOM order
  const childEntries: Array<{ el: HTMLElement; z: number; idx: number }> = [];
  for (let i = 0; i < children.length; i++) {
    const child = children[i];
    if (!(child instanceof HTMLElement)) continue;
    if (SKIP_TAGS.has(child.tagName) || child === navEl || navEl.contains(child)) continue;
    const childStyle = window.getComputedStyle(child);
    childEntries.push({
      el: child,
      z: getEffectiveZIndex(child, childStyle),
      idx: i,
    });
  }

  childEntries.sort((a, b) => (a.z !== b.z ? a.z - b.z : a.idx - b.idx));

  for (const entry of childEntries) {
    collectLayersAtPoint(entry.el, navEl, x, y, cumulativeOpacity, layers, onAsyncReady);
  }
};

export const sampleLuminanceAtPoint = (
  navEl: HTMLElement,
  x: number,
  y: number,
  onAsyncReady?: () => void
): number => {
  const layers: RgbaLayer[] = [];

  const bodyBg = parseRgbaString(window.getComputedStyle(document.body).backgroundColor);
  if (bodyBg) {
    layers.push(bodyBg);
  }

  collectLayersAtPoint(document.body, navEl, x, y, 1, layers, onAsyncReady);

  let r = 255;
  let g = 255;
  let b = 255;

  for (const layer of layers) {
    r = layer.r * layer.a + r * (1 - layer.a);
    g = layer.g * layer.a + g * (1 - layer.a);
    b = layer.b * layer.a + b * (1 - layer.a);
  }

  return getRelativeLuminance(r, g, b);
};

// Threshold 0.52 ensures pure whites, light grays, creams, and yellows render BLACK (#000),
// while darks, strong saturated colors (#FF553E coral, #7B42D6 purple, #0060DF blue, #1B4D20 green),
// and rich photographic areas render WHITE (#FFF) with zero intermediate blend colors.
const DARK_OR_STRONG_LUMINANCE_THRESHOLD = 0.52;

export const shouldUseWhiteForRect = (
  navEl: HTMLElement,
  rect: DOMRect | null | undefined,
  y: number,
  fallbackX: number,
  onAsyncReady?: () => void
): boolean => {
  const xs =
    rect && rect.width > 12
      ? [
          rect.left + rect.width * 0.2,
          rect.left + rect.width * 0.5,
          rect.left + rect.width * 0.8,
        ]
      : [fallbackX];

  let darkVotes = 0;
  for (const x of xs) {
    const clampedX = Math.max(4, Math.min(window.innerWidth - 4, x));
    const lum = sampleLuminanceAtPoint(navEl, clampedX, y, onAsyncReady);
    if (lum < DARK_OR_STRONG_LUMINANCE_THRESHOLD) {
      darkVotes++;
    }
  }

  return darkVotes >= Math.ceil(xs.length / 2);
};
