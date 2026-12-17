import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Notifies Google Tag Manager dataLayer on client-side route navigations.
 * Skips the initial mount because index.html already initializes GTM on page load.
 */
export default function GtmTracker() {
  const location = useLocation();
  const lastTrackedPathRef = useRef(`${location.pathname}${location.search}`);

  useEffect(() => {
    const currentPath = `${location.pathname}${location.search}`;
    if (currentPath === lastTrackedPathRef.current) {
      return;
    }
    lastTrackedPathRef.current = currentPath;

    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'spa_page_view',
        page_path: currentPath,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [location.pathname, location.search]);

  return null;
}
