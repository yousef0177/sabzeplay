import React, { useState } from 'react';
import { BLOG_DATA } from '../data/coursesData';
import { BlogPost } from '../types';

export const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section className="w-full py-12 bg-white" id="blog-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-extrabold text-emerald-800 bg-[#f0faf4] px-3.5 py-1 rounded-full border border-emerald-200">
              بانک مقالات تخصصی مهاجرت تحصیلی
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              آخرین مقالات و راهنماهای کاربردی
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            دستورالعمل‌های رسمی سفارت، ترفندهای نگارش و ددلاین‌های بورسیه
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_DATA.map(post => (
            <div
              key={post.id}
              className="p-6 rounded-3xl bg-[#faf8ff] border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                    {post.category}
                  </span>
                  <span className="text-slate-400">{post.readTime}</span>
                </div>

                <h3 className="text-base font-black text-slate-900 leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">{post.date}</span>
                <button
                  onClick={() => setSelectedPost(post)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#003523] hover:text-emerald-700 transition-colors"
                >
                  <span>مطالعه متن کامل مقاله</span>
                  <span className="material-symbols-outlined text-[16px] rotate-180">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Blog Article Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-6 text-right animate-fadeIn">
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-5 left-5 text-slate-400 hover:text-slate-800 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                {selectedPost.category}
              </span>
              <span className="text-xs text-slate-400">{selectedPost.date}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 leading-snug">
              {selectedPost.title}
            </h3>

            <div className="max-h-[60vh] overflow-y-auto pl-2 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line space-y-4 border-t border-b border-slate-100 py-4">
              {selectedPost.content}
            </div>

            <div className="mt-5 flex justify-between items-center">
              <span className="text-xs text-slate-500">تهیه شده در دپارتمان تولید محتوای سبز اپلای</span>
              <button
                onClick={() => setSelectedPost(null)}
                className="px-5 py-2.5 rounded-xl bg-[#003523] text-white text-xs font-bold"
              >
                بستن مقاله
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
