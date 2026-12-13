import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X, Calendar } from 'lucide-react';
import { getEventBySlug, getTodayIST } from '../data/events';
import './EventPromoBanner.css';

const EVENT_SLUG = 'pawspalooza-2027';
const STORAGE_KEY = `roksh_event_promo_dismissed_${EVENT_SLUG}`;

function readDismissed() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export default function EventPromoBanner() {
  const event = getEventBySlug(EVENT_SLUG);
  const [dismissed, setDismissed] = useState(readDismissed);

  if (!event || dismissed) {
    return null;
  }

  // Hide automatically on or after the event date in Asia/Kolkata (IST)
  if (getTodayIST() >= event.isoDate) {
    return null;
  }

  const handleDismiss = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDismissed(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <aside className="event-promo" aria-label={`${event.title} promotion`}>
      <Link to={`/events/${event.slug}`} className="event-promo-link">
        <div className="event-promo-accent" aria-hidden="true" />
        <div className="event-promo-body">
          <div className="event-promo-title-row">
            <strong className="event-promo-title">{event.title}</strong>
          </div>
          <p className="event-promo-tagline">{event.tagline}</p>
          <div className="event-promo-footer">
            <span className="event-promo-date">
              <Calendar size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>10 January 2027</span>
            </span>
            <span className="event-promo-cta">
              <span>Explore Event</span>
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>

      <button
        type="button"
        className="event-promo-close"
        onClick={handleDismiss}
        aria-label={`Dismiss ${event.title} promotion`}
      >
        <X size={15} strokeWidth={2} aria-hidden="true" />
      </button>
    </aside>
  );
}
