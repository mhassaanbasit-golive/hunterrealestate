import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';

interface HeroCollapseProps {
  onNewsletterSubmit?: (email: string) => void;
}

export const HeroCollapseSection: React.FC<HeroCollapseProps> = ({ onNewsletterSubmit }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const photoScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.88]);
  const photoOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.95]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    if (onNewsletterSubmit) onNewsletterSubmit(email);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
    }, 4000);
  };

  return (
    <section ref={containerRef} className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Compact Top-of-Section Headline Migration */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-10"
        >
          <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-[#0E0E10]">
            Stay Connected to Houston’s Architectural Market
          </h2>
          <p className="text-[#6B7280] text-base md:text-lg">
            Receive off-market property alerts, neighborhood reports, and design insights directly to your inbox.
          </p>
        </motion.div>

        {/* Email Capture Row */}
        <div className="max-w-md mx-auto mb-16">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email Address"
              required
              className="w-full px-6 py-3.5 rounded-full border border-gray-300 focus:outline-none focus:border-black focus:ring-1 focus:ring-black text-sm transition-all"
            />
            <button
              type="submit"
              className="w-full sm:w-auto whitespace-nowrap bg-[#0E0E10] text-white px-7 py-3.5 rounded-full font-medium text-sm hover:bg-black transition-all flex items-center justify-center gap-2 group shadow-md"
            >
              <span>{submitted ? 'Subscribed' : 'Stay Updated'}</span>
              <div className="w-6 h-6 rounded-full bg-white/20 text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                {submitted ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
              </div>
            </button>
          </form>
          {submitted && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-xs text-emerald-600 mt-2 font-medium"
            >
              Thank you! You have been subscribed to our private updates.
            </motion.p>
          )}
        </div>

        {/* Collapsed Photo Card Reappearance */}
        <motion.div
          style={{ scale: photoScale, opacity: photoOpacity }}
          className="relative w-full h-[400px] md:h-[520px] rounded-3xl overflow-hidden shadow-2xl mx-auto my-8 border border-gray-100"
        >
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85"
            alt="Houston Luxury Architectural Detail"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </motion.div>

        {/* Left & Right Supporting Lines beneath image */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-6 text-sm text-[#6B7280]">
          <p className="font-display font-medium text-[#0E0E10] text-lg md:text-xl">
            Discover homes designed to inspire.
          </p>
          <p className="text-right max-w-md font-light text-[#6B7280]">
            Handpicked Houston listings where location, design, and comfort meet.
          </p>
        </div>
      </div>
    </section>
  );
};
