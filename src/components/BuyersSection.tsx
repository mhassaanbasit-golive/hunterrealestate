import React from 'react';
import { motion } from 'motion/react';
import { Search, Compass, KeyRound, ArrowRight, ShieldCheck, Sparkles, Building2 } from 'lucide-react';

interface BuyersSectionProps {
  onContactClick: () => void;
}

export const BuyersSection: React.FC<BuyersSectionProps> = ({ onContactClick }) => {
  const steps = [
    {
      stepNumber: '01',
      title: 'Search & Off-Market Discovery',
      description:
        'Gain immediate access to curated MLS listings and private off-market properties across River Oaks, West University, Tanglewood, and the Heights before they hit public portals.',
      icon: Search,
    },
    {
      stepNumber: '02',
      title: 'Private Architectural Tours',
      description:
        'Experience tailored walk-throughs arranged at your convenience. We evaluate construction quality, neighborhood dynamics, and long-term asset value for every residence.',
      icon: Compass,
    },
    {
      stepNumber: '03',
      title: 'Strategic Negotiation & Closing',
      description:
        'Leverage our 50+ years of collective Inner-Loop negotiation expertise to secure optimal terms, handle thorough inspection due diligence, and navigate seamless closing.',
      icon: KeyRound,
    },
  ];

  return (
    <section id="buyers" className="py-20 md:py-36 bg-[#F9FAFB] overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]"
          >
            Buyer Advisory & Representation
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#0E0E10]"
          >
            Strategic guidance for your next home.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-lg md:text-xl text-[#6B7280] font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Navigating Houston’s premier residential markets requires deep local intelligence, swift timing, and discreet advisory. We align every search with your lifestyle and investment vision.
          </motion.p>
        </div>

        {/* 3-Step Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.stepNumber}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[11px] font-medium text-[#B08D57] tracking-widest uppercase">
                      STEP {step.stepNumber}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#F5F1EA] text-[#B08D57] border border-[#B08D57]/20 flex items-center justify-center group-hover:bg-[#0E0E10] group-hover:text-white group-hover:border-[#0E0E10] transition-all shadow-sm">
                      <Icon className="w-6 h-6" strokeWidth={2} />
                    </div>
                  </div>

                  <h3 className="font-display text-2xl font-medium text-[#0E0E10] group-hover:text-[#B08D57] transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#6B7280] leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100 flex items-center text-xs font-semibold text-[#0E0E10] gap-2">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Value Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F5F1EA] text-[#B08D57] border border-[#B08D57]/20 flex items-center justify-center flex-shrink-0 mx-auto md:mx-0 shadow-sm">
              <ShieldCheck className="w-6 h-6" strokeWidth={2} />
            </div>
            <div>
              <h4 className="font-display text-base font-semibold text-[#0E0E10]">Protected Confidentiality</h4>
              <p className="text-xs text-[#6B7280] mt-1">Discreet search and client representation throughout every stage.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F5F1EA] text-[#B08D57] border border-[#B08D57]/20 flex items-center justify-center flex-shrink-0 mx-auto md:mx-0 shadow-sm">
              <Sparkles className="w-6 h-6" strokeWidth={2} />
            </div>
            <div>
              <h4 className="font-display text-base font-semibold text-[#0E0E10]">Off-Market Inventory</h4>
              <p className="text-xs text-[#6B7280] mt-1">Direct access to non-MLS whisper listings across Houston.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F5F1EA] text-[#B08D57] border border-[#B08D57]/20 flex items-center justify-center flex-shrink-0 mx-auto md:mx-0 shadow-sm">
              <Building2 className="w-6 h-6" strokeWidth={2} />
            </div>
            <div>
              <h4 className="font-display text-base font-semibold text-[#0E0E10]">Neighborhood Mastery</h4>
              <p className="text-xs text-[#6B7280] mt-1">Street-by-street valuation and architectural knowledge.</p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <div className="text-center pt-4">
          <button
            onClick={onContactClick}
            className="bg-[#0E0E10] text-white px-8 py-4 rounded-full font-medium text-sm hover:bg-black transition-all inline-flex items-center gap-3 group shadow-lg hover:scale-105 active:scale-95"
          >
            <span>Start Your Buyer Consultation</span>
            <div className="w-6 h-6 rounded-full bg-white/20 text-white flex items-center justify-center transition-transform group-hover:translate-x-1">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
