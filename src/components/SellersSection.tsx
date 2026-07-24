import React from 'react';
import { motion } from 'motion/react';
import { BarChart3, Camera, Megaphone, ArrowRight, Award, TrendingUp, Layers } from 'lucide-react';

interface SellersSectionProps {
  onContactClick: () => void;
}

export const SellersSection: React.FC<SellersSectionProps> = ({ onContactClick }) => {
  const marketingPillars = [
    {
      stepNumber: '01',
      title: 'Precision CMA & Valuation',
      description:
        'We perform rigorous Comparative Market Analyses (CMA) analyzing recent neighborhood micro-trends, architectural comps, and historical price per square foot to maximize asset return.',
      icon: BarChart3,
    },
    {
      stepNumber: '02',
      title: 'Architectural Media & Staging',
      description:
        'Every listing receives magazine-grade architectural photography, cinematic 4K video walkthroughs, high-end drone videography, and curated interior staging.',
      icon: Camera,
    },
    {
      stepNumber: '03',
      title: 'Targeted Global Distribution',
      description:
        'Your residence is presented to qualified buyers through targeted high-net-worth digital campaigns, luxury print features, and our private broker-network previews.',
      icon: Megaphone,
    },
  ];

  return (
    <section id="sellers" className="py-20 md:py-36 bg-white overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]"
          >
            Seller Advisory & Representation
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#0E0E10]"
          >
            Elevating Houston's finest residences.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-lg md:text-xl text-[#6B7280] font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Representing extraordinary homes demands an uncompromising marketing standard. We blend bespoke media production, precision market analysis, and high-touch advisory to achieve record-setting results.
          </motion.p>
        </div>

        {/* 3 Pillars Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {marketingPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.stepNumber}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-[#F9FAFB] p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[11px] font-medium text-[#B08D57] tracking-widest uppercase">
                      PILLAR {pillar.stepNumber}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#F5F1EA] text-[#B08D57] border border-[#B08D57]/20 flex items-center justify-center group-hover:bg-[#0E0E10] group-hover:text-white group-hover:border-[#0E0E10] transition-all shadow-sm">
                      <Icon className="w-6 h-6" strokeWidth={2} />
                    </div>
                  </div>

                  <h3 className="font-display text-2xl font-medium text-[#0E0E10] group-hover:text-[#B08D57] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-[#6B7280] leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-200 flex items-center text-xs font-semibold text-[#0E0E10] gap-2">
                  <span>Explore strategy</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Performance Statistics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black text-white rounded-3xl p-8 md:p-12 shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-center text-[#B08D57] mb-2">
              <Award className="w-7 h-7" strokeWidth={2} />
            </div>
            <p className="font-display text-4xl md:text-5xl font-bold tracking-tight">Top 10%</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest font-mono">Houston Production Ranking</p>
          </div>

          <div className="space-y-2 border-y md:border-y-0 md:border-x border-white/10 py-6 md:py-0">
            <div className="flex items-center justify-center text-[#B08D57] mb-2">
              <TrendingUp className="w-7 h-7" strokeWidth={2} />
            </div>
            <p className="font-display text-4xl md:text-5xl font-bold tracking-tight">50+ Yrs</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest font-mono">Combined Leadership Experience</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-center text-[#B08D57] mb-2">
              <Layers className="w-7 h-7" strokeWidth={2} />
            </div>
            <p className="font-display text-4xl md:text-5xl font-bold tracking-tight">98.5%</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest font-mono">Average List-to-Sale Ratio</p>
          </div>
        </motion.div>

        {/* CTA */}
        <div className="text-center pt-4">
          <button
            onClick={onContactClick}
            className="bg-[#0E0E10] text-white px-8 py-4 rounded-full font-medium text-sm hover:bg-black transition-all inline-flex items-center gap-3 group shadow-lg hover:scale-105 active:scale-95"
          >
            <span>Request Confidential Home Valuation</span>
            <div className="w-6 h-6 rounded-full bg-white/20 text-white flex items-center justify-center transition-transform group-hover:translate-x-1">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
