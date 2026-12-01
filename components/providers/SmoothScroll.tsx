'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Inertial page scrolling (Lenis) on the window. Overlays, drawers, menus and
 * any element marked data-lenis-prevent keep native scrolling. Off for users
 * who ask for reduced motion; touch keeps native momentum (Lenis default).
 */
const NATIVE = '[role=dialog],[role=menu],[role=listbox],[data-vaul-drawer],[data-radix-scroll-area-viewport],[data-lenis-prevent]';

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.05,
      autoRaf: true,
      autoToggle: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      anchors: true,
      prevent: (node) => Boolean(node.closest?.(NATIVE)),
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
