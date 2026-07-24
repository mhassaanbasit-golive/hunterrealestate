import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp, ChevronDown, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { teamData } from '../data/team';
import { TeamMember } from '../types';

interface WhyHunterSectionProps {
  onContactAgent?: (agent: TeamMember) => void;
}

export const WhyHunterSection: React.FC<WhyHunterSectionProps> = ({ onContactAgent }) => {
  const [openAccordionIdx, setOpenAccordionIdx] = useState<number>(0);
  const [selectedAgent, setSelectedAgent] = useState<TeamMember | null>(null);

  const accordionItems = [
    {
      title: 'Deep Local Expertise',
      content:
        'Trace Holcomb and Chris Charboneau bring over 50 years of combined experience and consistent top-10% production across Houston’s Inner Loop and beyond.',
    },
    {
      title: 'Personalized Guidance',
      content:
        'From first showing to closing day, every client gets a strategy built around their goals.',
    },
    {
      title: 'Exclusive Inner-Loop Access',
      content:
        'From River Oaks to West University, the Heights to the Medical Center, we know these streets block by block.',
    },
    {
      title: 'Modern Marketing',
      content:
        'Professional photography, targeted digital campaigns, and sharp positioning for every listing.',
    },
    {
      title: 'Seamless Transactions',
      content:
        'A dedicated team of ten agents means responsive communication at every step.',
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenAccordionIdx((prev) => (prev === index ? -1 : index));
  };

  return (
    <section id="why-hunter" className="py-20 md:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-20 md:space-y-28">
        {/* Value Props Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-4xl mx-auto space-y-4"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]">
            The Hunter Real Estate Difference
          </span>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#0E0E10] leading-tight">
            The art of exceptional service begins in the details.
          </h2>
          <p className="text-[#6B7280] text-lg md:text-xl font-normal max-w-2xl mx-auto">
            Discover why Houston families trust Hunter Real Estate Group with their next chapter.
          </p>
        </motion.div>

        {/* 2-Column Accordion & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="divide-y divide-gray-200 border-t border-b border-gray-200"
          >
            {accordionItems.map((item, index) => {
              const isOpen = openAccordionIdx === index;
              return (
                <div key={item.title} className="py-6">
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between text-left group"
                  >
                    <span className="font-display text-xl md:text-2xl font-medium text-[#0E0E10] group-hover:text-amber-600 transition-colors">
                      {item.title}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#0E0E10] group-hover:bg-black group-hover:text-white transition-all">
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
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>

          {/* Right Column: Interior Photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[480px] md:h-[580px] rounded-3xl overflow-hidden shadow-2xl border border-gray-100"
          >
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
              alt="Houston Luxury Interior Living Salon"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold mb-1">
                River Oaks Private Sanctuary
              </p>
              <p className="font-display text-xl md:text-2xl font-light">
                “Every detail in a luxury home represents an opportunity for extraordinary living.”
              </p>
            </div>
          </motion.div>
        </div>

        {/* Meet the Team Grid */}
        <div id="team" className="pt-16 border-t border-gray-100 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]">
                Houston Brokerage Leadership
              </span>
              <h3 className="font-display text-3xl md:text-5xl font-medium text-[#0E0E10] mt-2">
                Meet the Team
              </h3>
            </div>
            <p className="text-sm text-[#6B7280] max-w-md">
              A dedicated team of ten specialized advisors bringing responsive communication and local mastery to every transaction.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {teamData.map((agent, index) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onClick={() => setSelectedAgent(agent)}
                className="group bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 sm:h-52 rounded-xl overflow-hidden mb-3">
                    <img
                      src={agent.image}
                      alt={agent.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h4 className="font-display font-medium text-[#0E0E10] text-base group-hover:text-[#B08D57] transition-colors">
                    {agent.name}
                  </h4>
                  <p className="text-xs text-[#6B7280] font-light mt-0.5">{agent.title}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-[#6B7280]">
                  <span>View Bio</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Agent Detail Modal */}
      {selectedAgent && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full space-y-6 relative shadow-2xl border border-gray-100">
            <button
              onClick={() => setSelectedAgent(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-gray-100 hover:bg-black hover:text-white flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            <div className="flex items-center gap-4">
              <img
                src={selectedAgent.image}
                alt={selectedAgent.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-2xl object-cover"
              />
              <div>
                <h3 className="font-display text-2xl font-medium text-[#0E0E10]">{selectedAgent.name}</h3>
                <p className="text-sm text-[#6B7280]">{selectedAgent.title}</p>
                <p className="text-xs text-[#6B7280] mt-1">Hunter Real Estate Group, L.P.</p>
              </div>
            </div>

            <p className="text-sm text-[#6B7280] leading-relaxed font-light">
              {selectedAgent.bio}
            </p>

            <div className="pt-4 border-t border-gray-100 space-y-2 text-xs font-medium text-[#0E0E10]">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-500" />
                <a href={`tel:${selectedAgent.phone}`} className="hover:underline">{selectedAgent.phone}</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-500" />
                <a href={`mailto:${selectedAgent.email}`} className="hover:underline">{selectedAgent.email}</a>
              </div>
            </div>

            <button
              onClick={() => {
                const agent = selectedAgent;
                setSelectedAgent(null);
                if (onContactAgent) onContactAgent(agent);
              }}
              className="w-full bg-[#0E0E10] text-white py-3 rounded-full text-xs font-medium hover:bg-black transition-colors"
            >
              Contact {selectedAgent.name}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
