import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        {/* 1. Logo: Fixed Left */}
        <Link to="/" className="header-logo-link" onClick={() => setIsMobileMenuOpen(false)} aria-label="Roksh Samsthe Foundation Home">
          <img 
            src="/assets/logo.png" 
            alt="Roksh Samsthe Foundation Logo" 
            className="header-logo-img" 
            width="42" 
            height="42" 
          />
        </Link>

        {/* 2. Organisation Name: Flexible Middle */}
        <div className="header-org-container">
          <Link to="/" className="header-org-link" onClick={() => setIsMobileMenuOpen(false)}>
            <span className="header-org-name">Roksh Samsthe</span>
            <span className="header-org-tagline">
              <span className="tagline-foundation">Foundation</span>
              <span className="tagline-sep"> · </span>
              <span className="tagline-loc">Bengaluru</span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            About
          </NavLink>
          <NavLink to="/our-work" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Our Work
          </NavLink>
          <NavLink to="/rescues" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Latest Rescues
          </NavLink>
          <NavLink to="/adopt" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Adopt
          </NavLink>
          <NavLink
            to="/events"
            className={({ isActive }) => `nav-link nav-link-events ${isActive ? 'active' : ''}`}
          >
            <span className="events-live-dot" aria-hidden="true" />
            <span className="events-link-label">Events</span>
          </NavLink>
          <NavLink to="/get-involved" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Get Involved
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Contact
          </NavLink>
        </nav>

        {/* Action Controls */}
        <div className="header-actions">
          <Link
            to="/donate"
            className="btn btn-primary donate-cta-btn"
            id="header-donate-btn"
            aria-label="Go to Donate page"
          >
            <Heart size={14} fill="currentColor" strokeWidth={0} />
            <span>Donate</span>
          </Link>

          <button 
            type="button" 
            className="mobile-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div className={`mobile-nav-drawer ${isMobileMenuOpen ? 'open' : ''}`} aria-hidden={!isMobileMenuOpen}>
        <div className="mobile-nav-inner">
          <div className="mobile-drawer-header">
            <div className="drawer-brand-card">
              <img 
                src="/assets/logo.png" 
                alt="Roksh Samsthe Logo" 
                width="38" 
                height="38" 
                className="drawer-brand-img" 
              />
              <div className="drawer-brand-text">
                <span className="drawer-brand-title">Roksh Samsthe Foundation</span>
                <span className="drawer-brand-tagline">Animal Welfare • Bengaluru</span>
              </div>
            </div>
          </div>

          <nav className="mobile-nav-links">
            <NavLink to="/" end className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/about" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              About Roksh
            </NavLink>
            <NavLink to="/our-work" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              Our Work
            </NavLink>
            <NavLink to="/rescues" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              Latest Rescues Archive
            </NavLink>
            <NavLink to="/adopt" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              Adopt a Dog
            </NavLink>
            <NavLink
              to="/events"
              className={({ isActive }) => `mobile-nav-link mobile-nav-link-events ${isActive ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="events-live-dot" aria-hidden="true" />
              <span className="events-link-label">Events</span>
            </NavLink>
            <NavLink to="/get-involved" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              Get Involved & Volunteer
            </NavLink>
            <NavLink to="/contact" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              Contact & Distress Reporting
            </NavLink>
            <NavLink to="/donate" className="mobile-nav-link text-gold font-bold" onClick={() => setIsMobileMenuOpen(false)}>
              Donate & Transparency Vault
            </NavLink>
          </nav>

          <div className="mobile-drawer-footer">
            <Link
              to="/donate"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn btn-primary btn-lg w-full"
            >
              <Heart size={18} fill="currentColor" strokeWidth={0} />
              <span>Donate via Instant UPI</span>
            </Link>
            <p className="mobile-trust-note">
              <ShieldCheck size={14} color="#15803D" />
              100% Genuine Rescues • IDFC First Bank: roksh@idfcbank
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
