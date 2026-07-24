import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Hero photo scale & fade as user scrolls
  const photoScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.9]);
  const photoOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.85]);

  return (
    <section ref={containerRef} className="relative min-h-[85vh] md:min-h-screen bg-sky-gradient pt-20 md:pt-24 pb-28 md:pb-24 flex flex-col justify-between overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex-1 flex flex-col justify-between">
        {/* Large Architectural Photo Container */}
        <motion.div
          style={{ scale: photoScale, opacity: photoOpacity }}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-[48vh] sm:h-[52vh] md:h-[62vh] rounded-[24px] md:rounded-[36px] overflow-hidden shadow-2xl mt-4"
        >
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=90"
            alt="Houston Luxury Architectural Residence"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </motion.div>

        {/* Headlines Directly Below Base */}
        <div className="pt-8 md:pt-12 pb-10 md:pb-6 max-w-5xl mx-auto text-center space-y-3 md:space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight text-[#0E0E10] leading-[1.05]"
          >
            Extraordinary living begins here.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-xl md:text-2xl text-[#6B7280] font-normal max-w-3xl mx-auto leading-relaxed pt-1 md:pt-2"
          >
            Refined. Trusted. Timeless.
          </motion.p>
        </div>

        {/* Down indicator */}
        <div className="flex justify-center pt-2">
          <button
            onClick={onExploreClick}
            aria-label="Scroll to featured homes"
            className="p-3 rounded-full border border-gray-200 text-[#0E0E10] hover:bg-black hover:text-white hover:scale-105 active:scale-95 transition-all duration-200 shadow-sm"
          >
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

