import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, ArrowRight, ExternalLink, Archive } from 'lucide-react';
import { getGroupedEvents } from '../data/events';
import { buildTrackedRegistrationUrl } from '../utils/utm';
import './EventsPage.css';

function EventArchiveCard({ event, status }) {
  const isUpcoming = status === 'upcoming';
  const trackedRegistrationUrl = buildTrackedRegistrationUrl(event.registrationUrl);

  return (
    <article className="event-archive-card">
      <div className="event-archive-media">
        <img
          src={event.heroImage}
          alt={event.heroImageAlt}
          className="event-archive-img"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="event-archive-body">
        <div className="event-archive-status-row">
          <span className={`event-status-text ${isUpcoming ? 'is-upcoming' : 'is-past'}`}>
            {isUpcoming ? 'Upcoming event' : 'Past event'}
          </span>
          <span className="event-archive-tagline">{event.tagline}</span>
        </div>

        <h3 className="event-archive-title">
          <Link to={`/events/${event.slug}`}>{event.title}</Link>
        </h3>

        <p className="event-archive-desc">{event.shortDescription}</p>

        <ul className="event-archive-meta">
          <li>
            <Calendar size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>{event.displayDate}</span>
          </li>
          <li>
            <Clock size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>{event.time}</span>
          </li>
          <li>
            <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>{event.venueShort}</span>
          </li>
        </ul>

        <div className="event-archive-partners">
          <span><strong>Hosted by:</strong> {event.hostedBy}</span>
          <span><strong>Organised by:</strong> {event.organisedBy}</span>
          <span><strong>Community partner:</strong> {event.communityPartner}</span>
        </div>

        <div className="event-archive-actions">
          <Link to={`/events/${event.slug}`} className="btn btn-primary btn-sm">
            <span>View Event Details</span>
            <ArrowRight size={15} strokeWidth={1.75} />
          </Link>

          {isUpcoming && event.registrationUrl && (
            <a
              href={trackedRegistrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <span>Register Your Dog</span>
              <ExternalLink size={14} strokeWidth={1.75} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function EventsPage() {
  const { upcoming, past } = getGroupedEvents();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Events | Roksh Samsthe Foundation';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="events-page">
      {/* Header matching existing Roksh page-hero pattern */}
      <section className="events-hero">
        <div className="container events-hero-inner">
          <h1 className="events-hero-title">Events</h1>
          <p className="events-hero-subtitle">
            Upcoming dog festivals, community gatherings, and awareness events organised by ROKSH Samsthe Foundation in Bengaluru. Events move to Past Events automatically after their scheduled date.
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="events-section" aria-labelledby="upcoming-events-heading">
        <div className="container">
          <div className="events-section-header">
            <div>
              <h2 id="upcoming-events-heading" className="events-section-title">
                Upcoming Events
              </h2>
              <p className="events-section-sub">
                Join us at our next community gathering.
              </p>
            </div>
            <span className="events-count-text">
              {upcoming.length} {upcoming.length === 1 ? 'event' : 'events'}
            </span>
          </div>

          {upcoming.length > 0 ? (
            <div className="events-grid">
              {upcoming.map((event) => (
                <EventArchiveCard key={event.id} event={event} status="upcoming" />
              ))}
            </div>
          ) : (
            <div className="events-empty-card">
              <Calendar size={24} strokeWidth={1.5} aria-hidden="true" />
              <h3>No upcoming events scheduled right now</h3>
              <p>Check back soon for future community gatherings and celebrations.</p>
            </div>
          )}
        </div>
      </section>

      {/* Past Events */}
      <section className="events-section events-section-past" aria-labelledby="past-events-heading">
        <div className="container">
          <div className="events-section-header">
            <div>
              <h2 id="past-events-heading" className="events-section-title">
                Past Events
              </h2>
              <p className="events-section-sub">
                An archive of completed ROKSH events. Past event pages remain permanently accessible.
              </p>
            </div>
            <span className="events-count-text">
              {past.length} {past.length === 1 ? 'event' : 'events'}
            </span>
          </div>

          {past.length > 0 ? (
            <div className="events-grid">
              {past.map((event) => (
                <EventArchiveCard key={event.id} event={event} status="past" />
              ))}
            </div>
          ) : (
            <div className="events-empty-card">
              <Archive size={24} strokeWidth={1.5} aria-hidden="true" />
              <h3>No past events archived yet</h3>
              <p>Completed events move here automatically after their scheduled date in Asia/Kolkata time.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
