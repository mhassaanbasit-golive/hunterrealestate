import React from 'react';

interface FooterProps {
  onOpenLegalModal: (title: string, content: string) => void;
  onNavigateToContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegalModal, onNavigateToContact }) => {
  const privacyContent = `
    HUNTER REAL ESTATE GROUP, L.P. PRIVACY POLICY
    
    1. Information Collection
    We collect personal information when you submit an inquiry form, request listing details, or subscribe to market intelligence updates. This information includes name, email, phone number, and property criteria.
    
    2. Use of Information
    Your information is exclusively utilized by Hunter Real Estate Group advisors to provide tailored real estate services, market reports, and property alerts. We do not sell or lease client data to third parties.
    
    3. Texas Real Estate Commission Information
    Texas law requires all real estate license holders to give the Information About Brokerage Services (IABS) and Consumer Protection Notice to prospective clients.
    
    4. Contact
    For privacy inquiries, please reach out to welcome@hunterrealestategroup.com or call (713) 572-0824.
  `;

  const termsContent = `
    HUNTER REAL ESTATE GROUP, L.P. TERMS OF USE
    
    1. Property Listings
    All listing information provided on this website is deemed reliable but is not guaranteed and should be independently verified. Properties subject to prior sale, change, or withdrawal.
    
    2. Equal Housing Opportunity
    Hunter Real Estate Group, L.P. fully supports the principles of the Fair Housing Act and the Equal Opportunity Act.
    
    3. Intellectual Property
    All photography, branding, wordmarks, and editorial content displayed on this domain are the intellectual property of Hunter Real Estate Group, L.P.
  `;

  return (
    <footer className="bg-white py-12 border-t border-gray-100 text-xs text-[#6B7280]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Links */}
        <div className="flex items-center gap-6">
          <button
            onClick={onNavigateToContact}
            className="hover:text-[#0E0E10] transition-colors"
          >
            Contact
          </button>
          <button
            onClick={() => onOpenLegalModal('Privacy Policy', privacyContent)}
            className="hover:text-[#0E0E10] transition-colors"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => onOpenLegalModal('Terms of Use', termsContent)}
            className="hover:text-[#0E0E10] transition-colors"
          >
            Terms
          </button>
        </div>

        {/* Center Wordmark */}
        <div className="flex items-baseline font-display text-lg font-semibold text-[#0E0E10]">
          <span>hunter</span>
          <span className="text-amber-500 text-xs ml-0.5 font-bold relative -top-1">*</span>
        </div>

        {/* Right Copyright */}
        <p className="text-center md:text-right text-[#6B7280]">
          © 2026 Hunter Real Estate Group, L.P. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
