import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { captureUtmParams } from '../utils/utm';

/**
 * Captures UTM parameters on initial landing and any subsequent route changes
 * with query parameters, persisting them in sessionStorage without extra state.
 */
export default function UtmTracker() {
  const { search } = useLocation();

  useEffect(() => {
    captureUtmParams(search);
  }, [search]);

  return null;
}
