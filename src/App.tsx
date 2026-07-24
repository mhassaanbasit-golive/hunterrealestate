/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { propertiesData } from './data/properties';
import { Property, TeamMember } from './types';
import { Header } from './components/Header';
import { MenuOverlay } from './components/MenuOverlay';
import { HeroSection } from './components/HeroSection';
import { HeroCollapseSection } from './components/HeroCollapseSection';
import { ListingsCarousel } from './components/ListingsCarousel';
import { AllListingsGrid } from './components/AllListingsGrid';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { BuyersSection } from './components/BuyersSection';
import { SellersSection } from './components/SellersSection';
import { WhyHunterSection } from './components/WhyHunterSection';
import { BlogSection } from './components/BlogSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { ClosingBanner } from './components/ClosingBanner';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { ChatWidget } from './components/ChatWidget';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [prefilledProperty, setPrefilledProperty] = useState<string | undefined>(undefined);
  const [legalModal, setLegalModal] = useState<{ title: string; content: string } | null>(null);

  const handleScrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePropertyInquire = (property: Property) => {
    setPrefilledProperty(property.name);
    handleScrollTo('contact');
  };

  const handleAgentContact = (agent: TeamMember) => {
    setPrefilledProperty(`Consultation with ${agent.name} (${agent.title})`);
    handleScrollTo('contact');
  };

  return (
    <div className="min-h-screen bg-white text-[#0E0E10] font-sans antialiased relative selection:bg-black selection:text-white">
      {/* Global Header */}
      <Header
        onOpenMenu={() => setIsMenuOpen(true)}
        isMenuOpen={isMenuOpen}
      />

      {/* Full-Screen Menu Overlay */}
      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleScrollTo}
      />

      {/* Main Content Area */}
      <main>
        {/* Section 1 — Hero */}
        <HeroSection onExploreClick={() => handleScrollTo('featured-listings')} />

        {/* Section 2 — Hero Collapse / Newsletter Capture */}
        <HeroCollapseSection />

        {/* Section 3 — Featured Listings Carousel */}
        <ListingsCarousel
          properties={propertiesData}
          onSelectProperty={(prop) => setSelectedProperty(prop)}
        />

        {/* All Listings Grid (For Sale, For Rent, Pending) */}
        <AllListingsGrid
          properties={propertiesData}
          onSelectProperty={(prop) => setSelectedProperty(prop)}
        />

        {/* Buyers Advisory Section */}
        <BuyersSection onContactClick={() => handleScrollTo('contact')} />

        {/* Sellers Advisory Section */}
        <SellersSection onContactClick={() => handleScrollTo('contact')} />

        {/* Section 5 — "Why Hunter?" (About & Meet the Team) */}
        <WhyHunterSection onContactAgent={handleAgentContact} />

        {/* Section 6 — Insights / Blog */}
        <BlogSection />

        {/* Section 7 — FAQ */}
        <FAQSection />

        {/* Section 8 — Contact / Closing CTA */}
        <ContactSection prefilledProperty={prefilledProperty} />

        {/* Section 9 — Final Closing Banner */}
        <ClosingBanner onContactClick={() => handleScrollTo('contact')} />
      </main>

      {/* Global Footer */}
      <Footer
        onOpenLegalModal={(title, content) => setLegalModal({ title, content })}
        onNavigateToContact={() => handleScrollTo('contact')}
      />

      {/* Property Detail Template Modal */}
      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onInquire={handlePropertyInquire}
      />

      {/* Legal Modal (Privacy Policy & Terms) */}
      <LegalModal
        title={legalModal?.title || null}
        content={legalModal?.content || null}
        onClose={() => setLegalModal(null)}
      />

      {/* AI Concierge Chat Widget */}
      <ChatWidget />
    </div>
  );
}
