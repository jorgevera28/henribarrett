import { useLayoutEffect, RefObject } from 'react';

interface ImageRevealRecord {
  inZone: boolean;
  loaded: boolean;
  revealed: boolean;
  wrap: HTMLElement | null;
}

const getDedicatedImageWrapper = (img: HTMLImageElement): HTMLElement | null => {
  const parent = img.parentElement;
  if (!parent) return null;

  const tag = parent.tagName;
  if (tag !== 'DIV' && tag !== 'SECTION' && tag !== 'FIGURE') return null;
  if (parent.closest('nav') || parent.closest('header')) return null;
  if (parent.hasAttribute('data-vimeo-container') || parent.hasAttribute('data-no-wrap-fade')) {
    return null;
  }

  // Only wrap-fade when parent contains solely this image (plus optional empty decorative hover overlays)
  const children = Array.from(parent.children);
  const onlyImageOrOverlay = children.every((child) => {
    if (child === img) return true;
    if (
      child instanceof HTMLElement &&
      child.tagName === 'DIV' &&
      child.children.length === 0 &&
      (child.textContent ?? '').trim() === ''
    ) {
      return true;
    }
    return false;
  });
  if (!onlyImageOrOverlay) return null;

  const hasDirectText = Array.from(parent.childNodes).some(
    (node) => node.nodeType === Node.TEXT_NODE && (node.textContent ?? '').trim() !== ''
  );
  if (hasDirectText) return null;

  return parent;
};

/**
 * Applies an ultra-smooth, zone-based fade-in reveal from a transparent background
 * across all showcase images as they enter the user's viewing zone and finish loading.
 */
export function useShowcaseImageFade(
  containerRef: RefObject<HTMLElement | null>,
  viewModeKey?: string
) {
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const records = new WeakMap<HTMLImageElement, ImageRevealRecord>();
    const trackedImages = new Set<HTMLImageElement>();
    const cleanupTimers = new Set<number>();
    let disposed = false;

    const revealImage = (img: HTMLImageElement, delayMs = 0) => {
      const rec = records.get(img);
      if (!rec || rec.revealed || disposed) return;
      rec.revealed = true;
      img.dataset.showcaseFadeState = 'revealed';

      const targetEl: HTMLElement = rec.wrap ?? img;
      const hiddenClass = rec.wrap ? 'showcase-img-wrap-hidden' : 'showcase-img-fade-hidden';
      const transitionClass = rec.wrap
        ? 'showcase-img-wrap-transition'
        : 'showcase-img-fade-transition';

      if (delayMs > 0) {
        targetEl.style.setProperty('--showcase-fade-delay', `${delayMs}ms`);
      } else {
        targetEl.style.removeProperty('--showcase-fade-delay');
      }

      targetEl.classList.add(transitionClass);

      // Double rAF guarantees the browser paints opacity: 0 on transparent backdrop before transitioning
      requestAnimationFrame(() => {
        if (disposed) return;
        requestAnimationFrame(() => {
          if (disposed) return;
          targetEl.classList.remove(hiddenClass);
        });
      });

      const timer = window.setTimeout(() => {
        cleanupTimers.delete(timer);
        if (disposed) return;
        targetEl.classList.remove(transitionClass);
        targetEl.style.removeProperty('--showcase-fade-delay');
        img.dataset.showcaseFadeState = 'done';
      }, 1550 + delayMs);

      cleanupTimers.add(timer);
    };

    const tryReveal = (img: HTMLImageElement, delayMs = 0) => {
      const rec = records.get(img);
      if (!rec || rec.revealed || disposed) return;
      if (!rec.inZone || !rec.loaded) return;

      if (typeof img.decode === 'function' && img.naturalWidth > 0) {
        img
          .decode()
          .catch(() => {})
          .finally(() => {
            if (!disposed) {
              revealImage(img, delayMs);
            }
          });
      } else {
        revealImage(img, delayMs);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const batchToReveal: HTMLImageElement[] = [];

        for (const entry of entries) {
          const img = entry.target as HTMLImageElement;
          const rec = records.get(img);
          if (!rec || rec.revealed) continue;

          if (entry.isIntersecting) {
            rec.inZone = true;
            observer.unobserve(img);
            if (rec.loaded) {
              batchToReveal.push(img);
            }
          }
        }

        batchToReveal.forEach((img, idx) => {
          const delayMs = batchToReveal.length > 1 ? Math.min(idx * 120, 360) : 0;
          tryReveal(img, delayMs);
        });
      },
      {
        root: null,
        rootMargin: '180px 0px -24px 0px',
        threshold: 0,
      }
    );

    const onImgLoad = (e: Event) => {
      const img = e.currentTarget as HTMLImageElement;
      const rec = records.get(img);
      if (!rec || rec.revealed) return;
      rec.loaded = true;
      tryReveal(img, 0);
    };

    const onImgError = (e: Event) => {
      const img = e.currentTarget as HTMLImageElement;
      const rec = records.get(img);
      if (!rec || rec.revealed) return;
      // Allow any inline onError fallback src a moment to initiate loading
      const timer = window.setTimeout(() => {
        cleanupTimers.delete(timer);
        if (disposed) return;
        const currentRec = records.get(img);
        if (!currentRec || currentRec.revealed) return;
        if (img.complete) {
          currentRec.loaded = true;
          tryReveal(img, 0);
        }
      }, 120);
      cleanupTimers.add(timer);
    };

    const registerImage = (img: HTMLImageElement) => {
      if (trackedImages.has(img)) return;
      if (img.closest('nav') || img.hasAttribute('data-no-fade')) return;
      if (
        img.dataset.showcaseFadeState === 'revealed' ||
        img.dataset.showcaseFadeState === 'done'
      ) {
        return;
      }

      const isHeader = Boolean(img.closest('header'));
      const alreadyLoaded = img.complete && img.naturalWidth > 0;

      // Keep already-cached header hero visible immediately for seamless continuity transitions
      if (isHeader && alreadyLoaded) {
        img.dataset.showcaseFadeState = 'done';
        return;
      }

      const wrap = getDedicatedImageWrapper(img);

      trackedImages.add(img);
      records.set(img, {
        inZone: isHeader,
        loaded: alreadyLoaded,
        revealed: false,
        wrap,
      });

      if (wrap) {
        wrap.classList.add('showcase-img-wrap-hidden');
      } else {
        img.classList.add('showcase-img-fade-hidden');
      }

      img.addEventListener('load', onImgLoad);
      img.addEventListener('error', onImgError);

      if (!isHeader) {
        observer.observe(img);
      }
    };

    const scanContainer = () => {
      container.querySelectorAll('img').forEach((img) => registerImage(img));
    };

    scanContainer();

    const mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLImageElement) {
            registerImage(node);
          } else if (node instanceof HTMLElement) {
            node.querySelectorAll('img').forEach((img) => registerImage(img));
          }
        });
      }
    });

    mutationObserver.observe(container, { childList: true, subtree: true });

    return () => {
      disposed = true;
      observer.disconnect();
      mutationObserver.disconnect();
      cleanupTimers.forEach((id) => window.clearTimeout(id));
      cleanupTimers.clear();
      trackedImages.forEach((img) => {
        img.removeEventListener('load', onImgLoad);
        img.removeEventListener('error', onImgError);
        const rec = records.get(img);
        if (img.dataset.showcaseFadeState === 'revealed') {
          if (rec?.wrap) {
            rec.wrap.classList.remove('showcase-img-wrap-hidden', 'showcase-img-wrap-transition');
            rec.wrap.style.removeProperty('--showcase-fade-delay');
          }
          img.classList.remove('showcase-img-fade-hidden', 'showcase-img-fade-transition');
          img.style.removeProperty('--showcase-fade-delay');
          img.dataset.showcaseFadeState = 'done';
        }
      });
      trackedImages.clear();
    };
  }, [containerRef, viewModeKey]);
}
