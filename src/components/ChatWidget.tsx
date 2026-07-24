import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, RefreshCw } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const INITIAL_GREETING =
  "Welcome to Hunter Real Estate Group. I am your AI Concierge. How may I assist you today with our luxury Houston listings, co-founders Trace Holcomb & Chris Charboneau, or market advisory?";

const STARTER_PROMPTS = [
  "View Active Listings",
  "Contact Trace Holcomb or Chris Charboneau",
  "Explore Houston Neighborhoods",
];

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      content: INITIAL_GREETING,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const messageText = (textToSend || input).trim();
    if (!messageText || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const payloadMessages = newMessages.map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        content: msg.content,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }

      const data = await res.json();
      const replyText =
        data.reply ||
        "I'm currently updating my portal. Please reach our team directly at (713) 572-0824 or email welcome@hunterrealestategroup.com.";

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const fallbackMessage: ChatMessage = {
        id: `assistant-err-${Date.now()}`,
        role: 'assistant',
        content:
          "My digital portal is updating right now. Please email welcome@hunterrealestategroup.com or call (713) 572-0824 and our team will help right away.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Scrim (Mobile Bottom Sheet & Desktop) */}
            <motion.div
              key="chat-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs z-[9998]"
            />

            {/* Chat Panel: Full-width Bottom Sheet on Mobile, Floating Card on Desktop */}
            <motion.div
              key="chat-panel"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed z-[9999] inset-x-0 bottom-0 w-full h-[88dvh] max-h-[88dvh] rounded-t-3xl rounded-b-none md:inset-auto md:bottom-[96px] md:right-6 md:w-[380px] md:h-[520px] md:max-h-[70vh] md:rounded-3xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.25)] border border-gray-100 flex flex-col overflow-hidden font-sans"
            >
              {/* Header Bar */}
              <div className="px-5 py-4 border-b border-gray-100 bg-white flex items-center justify-between flex-shrink-0">
                <div className="flex items-center space-x-2">
                  <a href="#" className="flex items-baseline font-display text-lg font-semibold tracking-tight text-[#0E0E10]">
                    <span>hunter</span>
                    <span className="text-[#B08D57] font-sans text-xs ml-0.5 font-bold relative -top-1">
                      *
                    </span>
                  </a>
                  <span className="h-3 w-px bg-gray-200 mx-1" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#B08D57]">
                    AI Concierge
                  </span>
                </div>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => {
                      setMessages([
                        {
                          id: `init-${Date.now()}`,
                          role: 'assistant',
                          content: INITIAL_GREETING,
                          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        },
                      ]);
                    }}
                    title="Reset Conversation"
                    aria-label="Reset Conversation"
                    className="p-2 text-gray-400 hover:text-[#0E0E10] transition-colors rounded-full hover:bg-gray-50 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    aria-label="Close Chat"
                    className="p-2 text-gray-500 hover:text-[#0E0E10] transition-colors rounded-full hover:bg-gray-100 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Scrollable Message Thread */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FAFAFA]/60">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3.5 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-[#0E0E10] text-white rounded-2xl rounded-tr-none shadow-xs'
                          : 'bg-[#F5F1EA] text-[#0E0E10] rounded-2xl rounded-tl-none border border-[#B08D57]/15 shadow-xs'
                      }`}
                    >
                      {msg.content}
                    </div>
                    <span className={`text-[10px] text-gray-400 mt-1.5 ${msg.role === 'user' ? 'pr-1' : 'pl-1'}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                ))}

                {/* Suggested Consultation Buttons */}
                {messages.length === 1 && !isLoading && (
                  <div className="pt-2 space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 pl-1">
                      Suggested Consultations:
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {STARTER_PROMPTS.map((prompt, idx) => (
                        <motion.button
                          key={idx}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: idx * 0.05 }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSendMessage(prompt)}
                          className="text-left text-xs text-[#0E0E10] bg-white hover:bg-[#F5F1EA] border border-gray-200/80 hover:border-[#B08D57]/30 px-3.5 py-2.5 rounded-xl transition-colors shadow-2xs flex items-center justify-between group cursor-pointer"
                        >
                          <span>{prompt}</span>
                          <Sparkles className="w-3 h-3 text-[#B08D57] opacity-60 group-hover:opacity-100 transition-opacity" />
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Typing Indicator */}
                {isLoading && (
                  <div className="flex flex-col items-start">
                    <div className="bg-[#F5F1EA] border border-[#B08D57]/15 p-3.5 rounded-2xl rounded-tl-none flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 bg-[#B08D57] rounded-full animate-pulse" />
                      <span className="w-1.5 h-1.5 bg-[#B08D57] rounded-full animate-pulse [animation-delay:200ms]" />
                      <span className="w-1.5 h-1.5 bg-[#B08D57] rounded-full animate-pulse [animation-delay:400ms]" />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Row */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="p-3.5 border-t border-gray-100 bg-white flex items-center gap-2 flex-shrink-0"
              >
                <div className="relative flex-1">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask Hunter Real Estate..."
                    disabled={isLoading}
                    className="w-full bg-[#F5F1EA] text-[#0E0E10] placeholder:text-gray-400 px-4 py-3 text-sm rounded-full outline-none border border-transparent focus:border-[#B08D57]/40 transition-colors pr-10"
                  />
                  <motion.button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Send message"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0E0E10] text-white flex items-center justify-center transition-all disabled:opacity-30 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-sm cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 ml-0.5" />
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button (Completely unmounted/hidden when panel is open) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-[9999] flex items-center gap-3 justify-end pointer-events-auto font-sans"
          >
            {/* Fading Hover Label "Ask Hunter" */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, x: 10, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="hidden md:flex items-center gap-1.5 bg-[#0E0E10] text-white text-xs font-semibold tracking-wider px-3.5 py-2 rounded-full shadow-lg border border-white/10 whitespace-nowrap pointer-events-none"
                >
                  <span>Ask Hunter</span>
                  <span className="text-[#B08D57] font-bold">*</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Collapsed Trigger Button */}
            <motion.button
              onClick={() => setIsOpen(true)}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Open Ask Hunter AI"
              className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#0E0E10] text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] border border-white/15 flex items-center justify-center transition-colors group cursor-pointer overflow-hidden"
            >
              <div className="relative flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white stroke-[1.75]" />
                <span className="absolute -top-1 -right-1 text-[#B08D57] text-xs font-bold font-sans">
                  *
                </span>
              </div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
