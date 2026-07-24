import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface ClosingBannerProps {
  onContactClick: () => void;
}

export const ClosingBanner: React.FC<ClosingBannerProps> = ({ onContactClick }) => {
  return (
    <section className="relative py-28 md:py-40 bg-sky-gradient overflow-hidden border-t border-sky-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="relative rounded-[36px] overflow-hidden shadow-2xl p-10 md:p-20 text-center bg-gray-900 text-white min-h-[420px] flex flex-col items-center justify-center space-y-6">
          {/* Background Photo Overlay */}
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85"
            alt="Houston Estate at Dusk"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-3xl space-y-4"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              Hunter Real Estate Group, L.P.
            </span>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight text-white leading-tight">
              Your dream home awaits.
            </h2>
            <p className="text-base md:text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed pt-2">
              Whether you're searching an existing listing or ready to make a move, Hunter Real Estate Group is here to guide you.
            </p>

            <div className="pt-6">
              <button
                onClick={onContactClick}
                className="bg-white text-[#0E0E10] px-8 py-4 rounded-full font-medium text-sm hover:bg-gray-100 hover:scale-105 active:scale-95 transition-all duration-200 inline-flex items-center gap-3 group shadow-xl"
              >
                <span>Get In Touch</span>
                <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
