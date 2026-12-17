import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  Trophy,
  Gift,
  Award,
  Heart,
  Sparkles,
  PawPrint,
  Star,
  Music,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Users,
} from 'lucide-react';
import { getEventBySlug, getEventStatus } from '../data/events';
import { buildTrackedRegistrationUrl } from '../utils/utm';
import NotFoundPage from './NotFoundPage';
import './EventDetailPage.css';

const CATEGORY_ICONS = [Heart, Sparkles, PawPrint, Star, Music, CheckCircle2, Trophy];

export default function EventDetailPage() {
  const { slug } = useParams();
  const event = getEventBySlug(slug);

  useEffect(() => {
    if (!event) return;
    const previousTitle = document.title;
    document.title = `${event.title} | Roksh Samsthe Foundation`;
    return () => {
      document.title = previousTitle;
    };
  }, [event]);

  if (!event) {
    return <NotFoundPage />;
  }

  const status = getEventStatus(event);
  const isUpcoming = status === 'upcoming';
  const trackedRegistrationUrl = buildTrackedRegistrationUrl(event.registrationUrl);

  return (
    <article className="paw-page">
      {/* Breadcrumb Bar */}
      <div className="paw-breadcrumb-bar">
        <div className="container paw-breadcrumb-inner">
          <Link to="/events" className="paw-back-link">
            <ArrowLeft size={16} strokeWidth={1.75} />
            <span>Back to All Events</span>
          </Link>
          <span className={`paw-status-text ${isUpcoming ? 'is-upcoming' : 'is-past'}`}>
            {isUpcoming ? 'Upcoming event' : 'Past event'}
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="paw-hero">
        <div className="container paw-hero-grid">
          <div className="paw-hero-copy">
            <h1 className="paw-hero-title">{event.title}</h1>
            <p className="paw-hero-tagline">{event.tagline}</p>

            <p className="paw-hero-lead">
              Join dog lovers, pet parents, and the Bengaluru community for an evening celebrating our furry companions, the joyful bond we share with them, and the people who care for community animals.
            </p>

            <div className="paw-hero-meta-grid">
              <div className="paw-meta-chip">
                <Calendar size={16} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <span className="chip-label">Date</span>
                  <strong>{event.displayDate}</strong>
                </div>
              </div>

              <div className="paw-meta-chip">
                <Clock size={16} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <span className="chip-label">Time</span>
                  <strong>{event.time}</strong>
                </div>
              </div>

              <div className="paw-meta-chip chip-full">
                <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <span className="chip-label">Venue</span>
                  <strong>{event.venueFull}</strong>
                </div>
              </div>
            </div>

            <div className="paw-hero-actions">
              {isUpcoming && (
                <a
                  href={trackedRegistrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                >
                  <span>Register Your Dog</span>
                  <ExternalLink size={16} strokeWidth={1.75} />
                </a>
              )}
              <a href="#registration" className="btn btn-secondary btn-lg">
                <span>View Pricing & Benefits</span>
              </a>
            </div>
          </div>

          <div className="paw-hero-visual">
            <div className="paw-hero-photo-frame">
              <img
                src={event.heroImage}
                alt={event.heroImageAlt}
                className="paw-hero-img"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hosts, Organiser & Community Partner (Text-only) */}
      <section className="paw-organisers-section" aria-label="Hosts and Organisers">
        <div className="container">
          <div className="paw-organisers-grid">
            <div className="paw-org-card accent-sky">
              <span className="paw-org-role">Hosted by</span>
              <strong className="paw-org-name">{event.hostedBy}</strong>
            </div>
            <div className="paw-org-card accent-amber">
              <span className="paw-org-role">Organised by</span>
              <strong className="paw-org-name">{event.organisedBy}</strong>
            </div>
            <div className="paw-org-card accent-teal">
              <span className="paw-org-role">Community partner</span>
              <strong className="paw-org-name">{event.communityPartner}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Fashion Show Competition */}
      <section className="paw-section paw-section-cream" id="competition">
        <div className="container">
          <div className="paw-split-header">
            <div className="paw-split-text">
              <h2 className="paw-section-title">Fashion Show Competition</h2>
              <p className="paw-section-desc">
                Dress up, show off your dog’s personality, and celebrate the bond you share together across our main prizes and seven competition categories.
              </p>

              <div className="paw-prizes-row">
                {event.mainPrizes.map((prize, idx) => (
                  <div key={prize} className={`paw-prize-card prize-${idx + 1}`}>
                    <Trophy size={18} strokeWidth={1.5} aria-hidden="true" />
                    <strong>{prize}</strong>
                  </div>
                ))}
              </div>
              <p className="paw-prize-note">{event.mainPrizeNote}</p>
            </div>

            <div className="paw-split-visual">
              <div className="paw-rounded-frame">
                <img
                  src={event.images.fashionShow}
                  alt={event.images.fashionShowAlt}
                  className="paw-feature-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="paw-categories-block">
            <h3 className="paw-sub-heading">Additional Competition Categories</h3>
            <div className="paw-categories-grid">
              {event.competitionCategories.map((cat, idx) => {
                const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
                return (
                  <div key={cat.title} className={`paw-cat-card accent-${cat.accent}`}>
                    <div className="paw-cat-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>
                    <div className="paw-cat-content">
                      <span className="paw-cat-num">0{idx + 1}</span>
                      <h4 className="paw-cat-title">{cat.title}</h4>
                      <p className="paw-cat-desc">{cat.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Special Recognition Awards */}
      <section className="paw-section paw-section-warm" id="awards">
        <div className="container">
          <div className="paw-section-header">
            <h2 className="paw-section-title">Special Recognition Awards</h2>
            <p className="paw-section-desc">
              Celebrating the dedicated individuals and families making life kinder and safer for community animals.
            </p>
          </div>

          <div className="paw-awards-layout">
            <div className="paw-awards-list">
              {event.specialRecognitionAwards.map((award) => (
                <div key={award.title} className={`paw-award-card accent-${award.accent}`}>
                  <div className="paw-award-top">
                    <div className="paw-award-icon" aria-hidden="true">
                      <Award size={18} strokeWidth={1.5} />
                    </div>
                    <span className="paw-award-count">{award.count}</span>
                  </div>
                  <h3 className="paw-award-title">{award.title}</h3>
                  {award.description && (
                    <p className="paw-award-desc">{award.description}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="paw-awards-photo">
              <div className="paw-awards-photo-frame">
                <img
                  src={event.images.awards}
                  alt={event.images.awardsAlt}
                  className="paw-awards-img"
                  width="1000"
                  height="1503"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Pricing & Participant Benefits */}
      <section className="paw-section paw-section-cream" id="registration">
        <div className="container">
          <div className="paw-section-header paw-header-center">
            <h2 className="paw-section-title">Registration & Pricing</h2>
            <p className="paw-section-desc">
              {event.pricing.perDogNote}
            </p>
          </div>

          <div className="paw-registration-panel">
            <div className="paw-pricing-grid">
              <div className="paw-price-card">
                <div className="paw-price-content">
                  <h3 className="paw-price-name">{event.pricing.earlyBird.label}</h3>
                  <div className="paw-price-amount">₹{event.pricing.earlyBird.amount}</div>
                  <p className="paw-price-note-text">{event.pricing.earlyBird.note} · Per dog</p>
                </div>
                {isUpcoming && (
                  <a
                    href={trackedRegistrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg w-full"
                  >
                    <span>Register Your Dog</span>
                    <ExternalLink size={16} strokeWidth={1.75} />
                  </a>
                )}
              </div>

              <div className="paw-price-card">
                <div className="paw-price-content">
                  <h3 className="paw-price-name">{event.pricing.regular.label}</h3>
                  <div className="paw-price-amount">₹{event.pricing.regular.amount}</div>
                  <p className="paw-price-note-text">{event.pricing.regular.note} · Per dog</p>
                </div>
                {isUpcoming && (
                  <a
                    href={trackedRegistrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-lg w-full"
                  >
                    <span>Continue to Registration</span>
                    <ExternalLink size={16} strokeWidth={1.75} />
                  </a>
                )}
              </div>
            </div>

            <div className="paw-benefits-strip">
              <div className="paw-benefits-heading">
                <Gift size={18} strokeWidth={1.5} aria-hidden="true" />
                <h3>Every registered dog receives</h3>
              </div>
              <ul className="paw-benefits-list">
                {event.participantBenefits.map((benefit) => (
                  <li key={benefit}>
                    <CheckCircle2 size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Registration & Safety Information */}
      <section className="paw-section paw-section-warm" id="safety">
        <div className="container paw-safety-grid">
          <div className="paw-safety-photo">
            <div className="paw-rounded-frame">
              <img
                src={event.images.safety}
                alt={event.images.safetyAlt}
                className="paw-feature-img"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="paw-safety-content">
            <h2 className="paw-section-title">What to Bring & Registration Details</h2>

            <div className="paw-safety-callout">
              <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />
              <p>
                <strong>Important:</strong> {event.safetyNote}
              </p>
            </div>

            <div className="paw-form-details">
              <h3 className="paw-form-details-heading">
                <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
                Information collected in the official registration form:
              </h3>
              <ul className="paw-form-details-list">
                {event.tallyFormCollects.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {isUpcoming && (
              <div className="paw-safety-action">
                <a
                  href={trackedRegistrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                >
                  <span>Open Official Registration Form</span>
                  <ExternalLink size={16} strokeWidth={1.75} />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Venue & Closing Banner */}
      <section className="paw-section paw-section-dark" id="venue">
        <div className="container paw-closing-inner">
          <div className="paw-closing-copy">
            <h2 className="paw-closing-title">See You at Gopalan Signature Mall</h2>
            <p className="paw-closing-address">{event.venueFull}</p>
            <p className="paw-closing-time">
              {event.displayDate} · {event.time}
            </p>
          </div>

          <div className="paw-closing-actions">
            {isUpcoming && (
              <a
                href={trackedRegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                <span>Submit Your Registration</span>
                <ExternalLink size={16} strokeWidth={1.75} />
              </a>
            )}
            <Link to="/events" className="btn btn-secondary btn-lg paw-btn-on-dark">
              <Users size={16} strokeWidth={1.75} />
              <span>View All Events</span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
