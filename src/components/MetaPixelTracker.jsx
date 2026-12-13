import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Tracks client-side route navigations for the Meta Pixel initialized in index.html.
 * Skips the initial mount because index.html already sends the initial PageView.
 */
export default function MetaPixelTracker() {
  const location = useLocation();
  const lastTrackedPathRef = useRef(`${location.pathname}${location.search}`);

  useEffect(() => {
    const currentPath = `${location.pathname}${location.search}`;
    if (currentPath === lastTrackedPathRef.current) {
      return;
    }
    lastTrackedPathRef.current = currentPath;

    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [location.pathname, location.search]);

  return null;
}
