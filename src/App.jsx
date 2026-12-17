import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import DistressBanner from './components/DistressBanner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MetaPixelTracker from './components/MetaPixelTracker';
import GtmTracker from './components/GtmTracker';
import UtmTracker from './components/UtmTracker';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import OurWorkPage from './pages/OurWorkPage';
import RescuesPage from './pages/RescuesPage';
import RescueDetailPage from './pages/RescueDetailPage';
import FeedingPage from './pages/FeedingPage';
import GetInvolvedPage from './pages/GetInvolvedPage';
import DonatePage from './pages/DonatePage';
import ContactPage from './pages/ContactPage';
import AdoptPage from './pages/AdoptPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';

export default function App() {
  return (
    <ToastProvider>
      <div className="app-shell">
        <MetaPixelTracker />
        <UtmTracker />
        <DistressBanner />
        <Navbar />

        <main className="site-main" id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/our-work" element={<OurWorkPage />} />
            <Route path="/rescues" element={<RescuesPage />} />
            <Route path="/rescues/:id" element={<RescueDetailPage />} />
            <Route path="/feeding" element={<Navigate to="/our-work#feeding-drives" replace />} />
            <Route path="/adopt" element={<AdoptPage />} />
            <Route path="/get-involved" element={<GetInvolvedPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:slug" element={<EventDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
        <GtmTracker />
      </div>
    </ToastProvider>
  );
}
