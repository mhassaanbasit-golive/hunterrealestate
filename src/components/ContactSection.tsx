import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, UserCheck, Zap, Sparkles, CheckCircle2 } from 'lucide-react';
import { ContactFormData } from '../types';

interface ContactSectionProps {
  prefilledProperty?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledProperty }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    hearAbout: 'Google Search',
    message: prefilledProperty ? `I am interested in learning more about ${prefilledProperty}.` : '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 md:py-36 bg-sky-gradient overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]">
            Get In Touch
          </span>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight text-[#0E0E10]">
            Let's find your Houston home.
          </h2>
          <p className="text-lg md:text-xl text-[#6B7280] font-normal max-w-2xl mx-auto">
            Reach out to explore current listings or start the conversation about buying or selling.
          </p>
        </motion.div>

        {/* White Card Form */}
        <div className="max-w-xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10 space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-medium text-[#0E0E10]">
                Message Received
              </h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Thank you for contacting Hunter Real Estate Group. An advisor will reach out to you within 24 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', phone: '', hearAbout: 'Google Search', message: '' });
                }}
                className="mt-4 bg-[#0E0E10] text-white px-6 py-2.5 rounded-full text-xs font-medium hover:bg-black"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {prefilledProperty && (
                <div className="bg-sky-50 border border-sky-200 text-sky-900 px-4 py-2.5 rounded-2xl text-xs font-medium">
                  Inquiry regarding: <span className="font-bold">{prefilledProperty}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E0E10] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Will Barrow"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:border-black text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E0E10] mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="will@barrow.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:border-black text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E0E10] mb-2">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  placeholder="(713) 555-0199"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:border-black text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E0E10] mb-2">
                  How did you hear about us?
                </label>
                <select
                  value={formData.hearAbout}
                  onChange={(e) => setFormData({ ...formData, hearAbout: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:border-black text-sm bg-white"
                >
                  <option value="Google Search">Google Search</option>
                  <option value="Client Referral">Client Referral</option>
                  <option value="Instagram / Social Media">Instagram / Social Media</option>
                  <option value="Signage in Neighborhood">Signage in Neighborhood</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E0E10] mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your inquiry or vision"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:border-black text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0E0E10] text-white py-4 rounded-full font-medium text-sm hover:bg-black hover:scale-[1.02] active:scale-95 transition-all duration-200 flex items-center justify-center gap-3 group shadow-lg"
              >
                <span>Submit Inquiry</span>
                <div className="w-6 h-6 rounded-full bg-white/20 text-white flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            </form>
          )}
        </div>

        {/* 3-Column Icon Blocks Below Form */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-white/60 shadow-sm space-y-3 text-center md:text-left"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#F5F1EA] text-[#B08D57] border border-[#B08D57]/20 flex items-center justify-center mx-auto md:mx-0 shadow-sm">
              <UserCheck className="w-6 h-6" strokeWidth={2} />
            </div>
            <h4 className="font-display font-medium text-lg text-[#0E0E10]">
              Personalized Guidance
            </h4>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Get expert advice tailored to your goals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-white/60 shadow-sm space-y-3 text-center md:text-left"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#F5F1EA] text-[#B08D57] border border-[#B08D57]/20 flex items-center justify-center mx-auto md:mx-0 shadow-sm">
              <Zap className="w-6 h-6" strokeWidth={2} />
            </div>
            <h4 className="font-display font-medium text-lg text-[#0E0E10]">
              Quick Response Time
            </h4>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              We'll respond to your inquiry within 24 hours.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-white/60 shadow-sm space-y-3 text-center md:text-left"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#F5F1EA] text-[#B08D57] border border-[#B08D57]/20 flex items-center justify-center mx-auto md:mx-0 shadow-sm">
              <Sparkles className="w-6 h-6" strokeWidth={2} />
            </div>
            <h4 className="font-display font-medium text-lg text-[#0E0E10]">
              Exclusive Access
            </h4>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Learn about off-market and coming-soon listings first.
            </p>
          </motion.div>
        </div>

        {/* Direct Contact Details Plain Text */}
        <div className="text-center space-y-2 text-xs md:text-sm text-[#6B7280] pt-6 font-mono">
          <p>Phone: (713) 572-0824 · Toll-Free: (800) 782-9880</p>
          <p>Email: welcome@hunterrealestategroup.com</p>
          <p>Office: 5311 Kirby Drive, Suite 103, Houston, TX 77005</p>
        </div>
      </div>
    </section>
  );
};
