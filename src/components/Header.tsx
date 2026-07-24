import React, { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';

interface HeaderProps {
  onOpenMenu: () => void;
  isMenuOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMenu, isMenuOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 py-4 text-[#0E0E10]'
          : 'bg-transparent py-6 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logotype */}
        <a
          href="#"
          className="group flex items-baseline font-display text-2xl md:text-3xl font-semibold tracking-tight transition-opacity hover:opacity-80"
        >
          <span className={isScrolled ? 'text-[#0E0E10]' : 'text-[#0E0E10] md:text-white'}>
            hunter
          </span>
          <span className="text-amber-500 font-sans text-sm ml-0.5 font-bold relative -top-2">
            *
          </span>
        </a>

        {/* Menu Toggle Plus/Close Icon */}
        <button
          onClick={onOpenMenu}
          aria-label={isMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 ${
            isMenuOpen
              ? 'bg-white text-black border-white rotate-45'
              : isScrolled
              ? 'border-gray-300 text-[#0E0E10] hover:bg-black hover:text-white hover:border-black'
              : 'border-white/50 text-[#0E0E10] md:text-white hover:bg-white hover:text-black'
          }`}
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />}
        </button>
      </div>
    </header>
  );
};
