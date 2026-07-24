import React from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  title: string | null;
  content: string | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ title, content, onClose }) => {
  if (!title || !content) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl p-8 md:p-12 max-w-2xl w-full relative shadow-2xl space-y-6">
        <button
          onClick={onClose}
          aria-label="Close legal modal"
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-gray-100 hover:bg-black hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-display text-2xl font-medium text-[#0E0E10] border-b border-gray-100 pb-4">
          {title}
        </h3>

        <div className="whitespace-pre-line text-sm text-[#6B7280] leading-relaxed font-light max-h-[60vh] overflow-y-auto pr-2">
          {content}
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#0E0E10] text-white px-6 py-2.5 rounded-full text-xs font-medium hover:bg-black transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
