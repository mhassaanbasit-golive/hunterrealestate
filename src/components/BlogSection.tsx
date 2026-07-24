import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { blogPostsData } from '../data/blog';
import { BlogPost } from '../types';
import { ArrowUpRight, Clock, Calendar, X } from 'lucide-react';

export const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const featuredPost = blogPostsData.find((p) => p.isFeatured) || blogPostsData[0];
  const gridPosts = blogPostsData.filter((p) => p.id !== featuredPost.id);

  // Unified, refined category tag style sitewide
  const categoryTagClass = "bg-[#F5F1EA] text-[#B08D57] border border-[#B08D57]/20 text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full";

  return (
    <section id="blog" className="py-24 md:py-36 bg-[#F9FAFB] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]">
              Market Intelligence
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-[#0E0E10] mt-2">
              Houston market insights, trends, and guidance.
            </h2>
          </div>

          <button
            onClick={() => setSelectedPost(featuredPost)}
            className="whitespace-nowrap bg-[#0E0E10] text-white px-6 py-3 rounded-full font-medium text-xs hover:bg-black hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 group shadow-sm self-start md:self-auto"
          >
            <span>View all</span>
            <div className="w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-3 h-3" />
            </div>
          </button>
        </motion.div>

        {/* Featured Article Card */}
        {featuredPost && (
          <div
            onClick={() => setSelectedPost(featuredPost)}
            className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 h-72 lg:h-[420px] overflow-hidden relative">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-black/80 backdrop-blur-md text-amber-200 border border-amber-500/30 text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                  Must Read
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs text-[#6B7280]">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {featuredPost.date}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {featuredPost.readTime}
                  </span>
                </div>

                <h3 className="font-display text-2xl lg:text-3xl font-medium text-[#0E0E10] group-hover:text-amber-600 transition-colors leading-snug">
                  {featuredPost.title}
                </h3>

                <p className="text-sm text-[#6B7280] leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={featuredPost.authorAvatar}
                    alt={featuredPost.authorName}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#0E0E10]">{featuredPost.authorName}</p>
                    <p className="text-[11px] text-[#6B7280]">{featuredPost.authorTitle}</p>
                  </div>
                </div>

                <span className={categoryTagClass}>
                  {featuredPost.category}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 3-Column Grid of Articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {gridPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="h-52 overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#6B7280]">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h4 className="font-display text-lg font-medium text-[#0E0E10] group-hover:text-amber-600 transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h4>

                  <p className="text-xs text-[#6B7280] line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                <span className={categoryTagClass}>
                  {post.category}
                </span>
                <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center transition-transform group-hover:scale-110">
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Detail Modal */}
      {selectedPost && (
        <AnimatePresence>
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8 md:p-12 relative shadow-2xl space-y-6"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 hover:bg-black hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-3">
                <span className={categoryTagClass}>
                  {selectedPost.category}
                </span>
                <h2 className="font-display text-2xl md:text-4xl font-medium text-[#0E0E10] leading-tight">
                  {selectedPost.title}
                </h2>
                <div className="flex items-center gap-4 text-xs text-[#6B7280]">
                  <span>{selectedPost.date}</span>
                  <span>·</span>
                  <span>{selectedPost.readTime}</span>
                  <span>·</span>
                  <span>By {selectedPost.authorName}</span>
                </div>
              </div>

              <div className="h-64 md:h-80 rounded-2xl overflow-hidden">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4 text-base text-[#6B7280] leading-relaxed pt-2">
                {selectedPost.content.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedPost.authorAvatar}
                    alt={selectedPost.authorName}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#0E0E10]">{selectedPost.authorName}</p>
                    <p className="text-[11px] text-[#6B7280]">{selectedPost.authorTitle}</p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedPost(null)}
                  className="bg-[#0E0E10] text-white px-6 py-2.5 rounded-full text-xs font-medium hover:bg-black"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>
      )}
    </section>
  );
};
