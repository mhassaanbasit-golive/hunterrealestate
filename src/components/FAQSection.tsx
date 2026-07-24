import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { faqsData } from '../data/faqs';

export const FAQSection: React.FC = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIdx((prev) => (prev === index ? -1 : index));
  };

  return (
    <section id="faqs" className="py-24 md:py-36 bg-white border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]">
              Client Advisory
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-[#0E0E10] leading-tight">
              Frequently asked questions.
            </h2>
            <p className="text-lg text-[#6B7280] font-normal leading-relaxed pt-2">
              Answers to your questions, every step of the way.
            </p>
          </motion.div>

          {/* Right Column Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 divide-y divide-gray-200 border-t border-b border-gray-200"
          >
            {faqsData.map((faq, index) => {
              const isOpen = openFaqIdx === index;
              return (
                <div key={faq.id} className="py-6">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between text-left group gap-4"
                  >
                    <span className="font-display text-lg md:text-2xl font-medium text-[#0E0E10] group-hover:text-amber-600 transition-colors">
                      {faq.question}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-gray-200 flex-shrink-0 flex items-center justify-center text-[#0E0E10] group-hover:bg-black group-hover:text-white transition-all">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="text-base text-[#6B7280] leading-relaxed pt-4 font-light">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
