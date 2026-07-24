import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Property } from '../types';
import { ArrowLeft, ArrowRight, Bed, Bath, Maximize2, ArrowUpRight, X, CheckCircle, Calendar } from 'lucide-react';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
  onInquire: (property: Property) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({ property, onClose, onInquire }) => {
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);

  if (!property) return null;

  const photos = property.galleryImages.length > 0 ? property.galleryImages : [property.heroImage];

  const handlePrevPhoto = () => {
    setCurrentPhotoIdx((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNextPhoto = () => {
    setCurrentPhotoIdx((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md overflow-y-auto flex items-center justify-center p-4 md:p-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white text-[#0E0E10] w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl relative my-auto max-h-[92vh] flex flex-col"
        >
          {/* Top Bar Navigation */}
          <div className="p-6 md:px-10 md:py-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <button
              onClick={onClose}
              className="group flex items-center gap-2 text-sm font-medium text-[#6B7280] hover:text-[#0E0E10] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span className="group-hover:underline">← Go back</span>
            </button>

            {/* Top-right bed/bath icons */}
            <div className="flex items-center gap-4 text-xs md:text-sm font-medium text-[#6B7280]">
              <span className="flex items-center gap-1.5">
                <Bed className="w-4 h-4 text-black" /> {property.beds} Bd
              </span>
              <span className="flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-black" /> {property.baths} Ba
              </span>
              <span className="flex items-center gap-1.5">
                <Maximize2 className="w-4 h-4 text-black" /> {property.sqft.toLocaleString()} SqFt
              </span>
              <button
                onClick={onClose}
                aria-label="Close dialog"
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-black hover:text-white flex items-center justify-center transition-colors ml-2"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 md:p-10 overflow-y-auto space-y-8">
            {/* Title & Price Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-[#0E0E10] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                    {property.status}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#6B7280]">
                    {property.neighborhood}
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-[#0E0E10]">
                  {property.name}
                </h2>
                <p className="text-sm font-mono text-[#6B7280] mt-1">{property.address}</p>
              </div>

              {/* Price Badge */}
              <div className="bg-[#0E0E10] text-white px-6 py-3 rounded-full font-display font-bold text-2xl md:text-3xl tracking-tight shadow-md self-start md:self-auto">
                {property.price}
              </div>
            </div>

            <p className="text-base md:text-lg text-[#6B7280] leading-relaxed max-w-3xl">
              {property.description}
            </p>

            {/* Photo Gallery with Crossfade */}
            <div className="relative w-full h-[360px] md:h-[500px] rounded-3xl overflow-hidden shadow-xl group bg-gray-900">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPhotoIdx}
                  src={photos[currentPhotoIdx]}
                  alt={`${property.name} photo ${currentPhotoIdx + 1}`}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Semi-transparent Circular Gallery Controls */}
              {photos.length > 1 && (
                <>
                  <button
                    onClick={handlePrevPhoto}
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 backdrop-blur-md text-black border border-white/50 flex items-center justify-center shadow-lg transition-all hover:bg-white hover:scale-110"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextPhoto}
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 backdrop-blur-md text-black border border-white/50 flex items-center justify-center shadow-lg transition-all hover:bg-white hover:scale-110"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-mono">
                    {currentPhotoIdx + 1} / {photos.length}
                  </div>
                </>
              )}
            </div>

            {/* Thumbnail selector */}
            {photos.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
                {photos.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPhotoIdx(idx)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                      idx === currentPhotoIdx ? 'border-black ring-2 ring-black' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Key Features Pill Grid */}
            {property.features && property.features.length > 0 && (
              <div className="pt-4 border-t border-gray-100">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-3">
                  Property Highlights & Finishes
                </h4>
                <div className="flex flex-wrap gap-2">
                  {property.features.map((feat, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 bg-gray-100 text-[#0E0E10] px-4 py-2 rounded-full text-xs font-medium">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 4–6 Narrative Paragraphs */}
            <div className="space-y-4 pt-4 border-t border-gray-100 text-[#6B7280] text-base leading-relaxed">
              <h4 className="font-display text-2xl font-medium text-[#0E0E10]">
                Residence Architectural Overview
              </h4>
              {property.narrative.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Closing CTA */}
            <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 bg-sky-gradient-card p-8 rounded-3xl">
              <div>
                <h4 className="font-display text-2xl font-medium text-[#0E0E10]">
                  Interested in {property.name}?
                </h4>
                <p className="text-sm text-[#6B7280] mt-1">
                  Schedule a private walkthrough or request full floor plans and property disclosures.
                </p>
              </div>

              <button
                onClick={() => {
                  onInquire(property);
                  onClose();
                }}
                className="whitespace-nowrap bg-[#0E0E10] text-white px-8 py-4 rounded-full font-medium text-sm hover:bg-black transition-all flex items-center gap-3 group shadow-lg"
              >
                <span>Get In Touch</span>
                <div className="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
