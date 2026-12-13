import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Heart, ArrowRight, PawPrint } from 'lucide-react';
import './NotFoundPage.css';

export default function NotFoundPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = '404 — Page Not Found | Roksh Samsthe Foundation';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <section className="not-found-page" aria-labelledby="not-found-heading">
      <div className="container not-found-container">
        <div className="not-found-card">
          <div className="not-found-visual" aria-hidden="true">
            <img
              src="/assets/logo.png"
              alt="Roksh Samsthe Foundation"
              className="not-found-logo"
              width="72"
              height="72"
            />
            <span className="not-found-paw-badge">
              <PawPrint size={18} strokeWidth={2} />
            </span>
          </div>

          <p className="not-found-eyebrow">404 — Page Not Found</p>

          <h1 id="not-found-heading" className="not-found-title heading-display">
            Oops! This page has wandered off.
          </h1>

          <p className="not-found-description">
            The page you're looking for may have moved or no longer exists. But there are still plenty of ways to help animals find safety, care and loving homes.
          </p>

          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary btn-lg not-found-btn">
              <ArrowLeft size={17} />
              <span>Back to Homepage</span>
            </Link>
            <Link to="/donate" className="btn btn-secondary btn-lg not-found-btn">
              <Heart size={17} />
              <span>Support Our Work</span>
            </Link>
          </div>

          <Link to="/rescues" className="not-found-rescues-link">
            <span>Explore Our Rescues</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
