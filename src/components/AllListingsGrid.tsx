import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Property, PropertyStatus } from '../types';
import { Bed, Bath, Maximize2, ArrowUpRight } from 'lucide-react';

interface AllListingsGridProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
}

export const AllListingsGrid: React.FC<AllListingsGridProps> = ({ properties, onSelectProperty }) => {
  const [activeFilter, setActiveFilter] = useState<'All' | PropertyStatus>('All');

  const filteredProperties = activeFilter === 'All'
    ? properties
    : properties.filter((p) => p.status === activeFilter);

  return (
    <section id="properties" className="py-20 md:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header & Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-gray-100 pb-8"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]">
              Exclusive Portfolio
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-[#0E0E10] mt-2">
              All Houston Residences
            </h2>
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {(['All', 'For Sale', 'For Rent', 'Pending'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 whitespace-nowrap active:scale-95 ${
                  activeFilter === tab
                    ? 'bg-[#0E0E10] text-white shadow-md'
                    : 'bg-gray-100 text-[#6B7280] hover:bg-gray-200'
                }`}
              >
                {tab}
                <span className="ml-1.5 opacity-60">
                  ({tab === 'All' ? properties.length : properties.filter((p) => p.status === tab).length})
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => onSelectProperty(property)}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Photo with Luxury Hover Overlays */}
                <div className="relative h-64 md:h-72 overflow-hidden">
                  <img
                    src={property.heroImage}
                    alt={property.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />

                  {/* Dark Gradient Scrim (fades in on hover) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Status Badge (slides in top-left on hover only) */}
                  <div className="absolute top-4 left-4 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
                    <span className="bg-black/80 backdrop-blur-md text-amber-200 border border-amber-500/30 text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                      {property.status}
                    </span>
                  </div>

                  {/* "View Property →" label (slides up bottom-left on hover) */}
                  <div className="absolute bottom-4 left-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none text-xs font-medium text-white flex items-center gap-1.5">
                    <span>View Property</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-amber-300" />
                  </div>

                  {/* Price Pill (Always visible, bottom-right) */}
                  <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-[#0E0E10] shadow-md group-hover:shadow-lg transition-shadow">
                    {property.price}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                    {property.neighborhood}
                  </span>
                  <h3 className="font-display text-xl font-medium text-[#0E0E10] group-hover:text-amber-600 transition-colors">
                    {property.name}
                  </h3>
                  <p className="text-xs text-[#6B7280] font-mono">
                    {property.address}
                  </p>
                  <p className="text-xs text-[#6B7280] line-clamp-2 leading-relaxed">
                    {property.description}
                  </p>
                </div>
              </div>

              {/* Footer specs */}
              <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-xs text-[#6B7280] bg-gray-50/50">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 font-medium">
                    <Bed className="w-3.5 h-3.5 text-black" /> {property.beds} Bd
                  </span>
                  <span className="flex items-center gap-1 font-medium">
                    <Bath className="w-3.5 h-3.5 text-black" /> {property.baths} Ba
                  </span>
                  <span className="flex items-center gap-1 font-medium">
                    <Maximize2 className="w-3.5 h-3.5 text-black" /> {property.sqft.toLocaleString()} SqFt
                  </span>
                </div>
                <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center transition-transform group-hover:scale-110">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

