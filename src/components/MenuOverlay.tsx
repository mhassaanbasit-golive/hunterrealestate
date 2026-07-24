import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export const MenuOverlay: React.FC<MenuOverlayProps> = ({ isOpen, onClose, onNavigate }) => {
  const menuItems = [
    { label: 'Properties', target: 'properties' },
    { label: 'Buyers', target: 'buyers' },
    { label: 'Sellers', target: 'sellers' },
    { label: 'Neighborhoods', target: 'properties' },
    { label: 'Blog', target: 'blog' },
    { label: 'Why Hunter?', target: 'why-hunter' },
    { label: 'FAQs', target: 'faqs' },
    { label: 'Get In Touch', target: 'contact' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-8 md:p-16 overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onClose();
              }}
              className="flex items-baseline font-display text-2xl md:text-3xl font-semibold tracking-tight text-white hover:opacity-80 transition-opacity"
            >
              <span>hunter</span>
              <span className="text-amber-400 text-sm ml-0.5 relative -top-2">*</span>
            </a>

            <button
              onClick={onClose}
              aria-label="Close menu"
              className="w-11 h-11 rounded-full border border-white/30 text-white flex items-center justify-center transition-all duration-200 hover:bg-white hover:text-black hover:scale-105 active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Staggered Navigation Links */}
          <div className="max-w-7xl mx-auto w-full my-auto py-8 md:py-12">
            <nav className="flex flex-col space-y-3 sm:space-y-4 md:space-y-6">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.08 + index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <button
                    onClick={() => {
                      onNavigate(item.target);
                      onClose();
                    }}
                    className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white/80 hover:text-white hover:translate-x-3 transition-all duration-200 inline-block text-left py-1"
                  >
                    {item.label}
                  </button>
                </motion.div>
              ))}
            </nav>
          </div>

          {/* Footer Info inside Menu */}
          <div className="max-w-7xl mx-auto w-full pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between text-white/50 text-xs md:text-sm gap-4">
            <div>
              <p className="text-white/80 font-medium">Hunter Real Estate Group, L.P.</p>
              <p>5311 Kirby Drive, Suite 103 · Houston, TX 77005</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 md:gap-6">
              <a href="tel:7135720824" className="hover:text-white transition-colors">(713) 572-0824</a>
              <a href="mailto:welcome@hunterrealestategroup.com" className="hover:text-white transition-colors">welcome@hunterrealestategroup.com</a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
