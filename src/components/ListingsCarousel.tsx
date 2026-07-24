import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Bed, Bath, Maximize2, ArrowUpRight } from 'lucide-react';
import { Property } from '../types';

interface ListingsCarouselProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
}

export const ListingsCarousel: React.FC<ListingsCarouselProps> = ({ properties, onSelectProperty }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter only For Sale featured listings for carousel
  const carouselListings = properties.filter((p) => p.status === 'For Sale');

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? carouselListings.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === carouselListings.length - 1 ? 0 : prev + 1));
  };

  if (!carouselListings.length) return null;

  return (
    <section id="featured-listings" className="py-20 md:py-36 bg-[#F9FAFB] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]">
            Featured Private Collections
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-[#0E0E10] mt-2">
            Curated Houston Enclaves
          </h2>
        </motion.div>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4"
        >
          <button
            onClick={handlePrev}
            aria-label="Previous listing"
            className="w-12 h-12 rounded-full border border-black/30 flex items-center justify-center text-[#0E0E10] transition-all duration-300 hover:bg-black hover:text-white hover:border-black hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next listing"
            className="w-12 h-12 rounded-full border border-black/30 flex items-center justify-center text-[#0E0E10] transition-all duration-300 hover:bg-black hover:text-white hover:border-black hover:scale-105 active:scale-95"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>

      {/* Carousel Track */}
      <div className="relative max-w-6xl mx-auto px-4 md:px-0">
        <div className="flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
              className="w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col md:flex-row group cursor-pointer"
              onClick={() => onSelectProperty(carouselListings[currentIndex])}
            >
              {/* Image Side */}
              <div className="relative md:w-3/5 h-80 md:h-[480px] overflow-hidden">
                <img
                  src={carouselListings[currentIndex].heroImage}
                  alt={carouselListings[currentIndex].name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-black/80 backdrop-blur-md text-amber-200 border border-amber-500/30 text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                    {carouselListings[currentIndex].status}
                  </span>
                </div>
              </div>

              {/* Information Side */}
              <div className="md:w-2/5 p-8 md:p-10 flex flex-col justify-between bg-white">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                      {carouselListings[currentIndex].neighborhood}
                    </span>
                    <span className="font-display font-bold text-2xl text-[#0E0E10]">
                      {carouselListings[currentIndex].price}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-medium text-[#0E0E10] group-hover:text-amber-600 transition-colors">
                    {carouselListings[currentIndex].name}
                  </h3>

                  <p className="text-xs text-[#6B7280] font-mono">
                    {carouselListings[currentIndex].address}
                  </p>

                  <p className="text-sm text-[#6B7280] leading-relaxed line-clamp-3">
                    {carouselListings[currentIndex].description}
                  </p>
                </div>

                <div className="pt-8 border-t border-gray-100 flex items-center justify-between text-xs text-[#6B7280] font-medium">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Bed className="w-4 h-4 text-black" /> {carouselListings[currentIndex].beds} Beds
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="w-4 h-4 text-black" /> {carouselListings[currentIndex].baths} Baths
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize2 className="w-4 h-4 text-black" /> {carouselListings[currentIndex].sqft.toLocaleString()} SqFt
                    </span>
                  </div>

                  <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center transition-transform group-hover:scale-110">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {carouselListings.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-[#0E0E10]' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
