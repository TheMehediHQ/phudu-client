'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock, User, X } from 'lucide-react';

const CATEGORY_STYLES = {
  'Preventive Care': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Cardiology: 'bg-rose-50 text-rose-700 border-rose-200',
  'Patient Guide': 'bg-blue-50 text-blue-700 border-blue-200',
  Pediatrics: 'bg-amber-50 text-amber-700 border-amber-200',
  'Mental Health': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Dermatology: 'bg-purple-50 text-purple-700 border-purple-200',
  Nutrition: 'bg-teal-50 text-teal-700 border-teal-200',
};

function formatDate(dateStr) {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function BlogsClient({ blogs }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeBlog, setActiveBlog] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(blogs.map((b) => b.category).filter(Boolean)));
    return ['All', ...unique];
  }, [blogs]);

  const isFiltered = selectedCategory !== 'All';
  const featured = !isFiltered ? blogs[0] : null;
  const gridArticles = isFiltered
    ? blogs.filter((b) => b.category === selectedCategory)
    : blogs.slice(1);

  useEffect(() => {
    if (!activeBlog) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveBlog(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeBlog]);

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                active
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Featured Article */}
      {featured && (
        <article className="bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-600 text-white rounded-3xl p-7 sm:p-10 shadow-md">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-blue-100 mb-4">
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white">
              Featured • {featured.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(featured.date)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {featured.readTime}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight max-w-3xl">
            {featured.title}
          </h2>
          <p className="mt-3 text-blue-50 text-sm sm:text-base leading-relaxed max-w-3xl">
            {featured.excerpt}
          </p>

          <div className="mt-7 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{featured.author}</p>
                <p className="text-xs text-blue-100">{featured.authorRole}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveBlog(featured)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-blue-700 text-sm font-bold hover:bg-blue-50 transition w-fit cursor-pointer"
            >
              Read Full Guide <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      )}

      {/* Balanced Articles Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gridArticles.map((blog) => {
          const badgeStyle =
            CATEGORY_STYLES[blog.category] || 'bg-blue-50 text-blue-700 border-blue-200';
          return (
            <article
              key={blog.id || blog.title}
              className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 transition duration-200 flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${badgeStyle}`}>
                  {blog.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  {blog.readTime}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition">
                {blog.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mt-2.5 line-clamp-3">
                {blog.excerpt}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(blog.tags || []).slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-full bg-slate-100 text-[11px] font-medium text-slate-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-5">
                <div className="border-t border-slate-100 pt-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-slate-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{blog.author}</p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {formatDate(blog.date)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveBlog(blog)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 shrink-0 cursor-pointer"
                  >
                    Read <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Article Reader Modal */}
      {activeBlog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          onClick={() => setActiveBlog(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    CATEGORY_STYLES[activeBlog.category] ||
                    'bg-blue-50 text-blue-700 border-blue-200'
                  }`}
                >
                  {activeBlog.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(activeBlog.date)}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5" />
                  {activeBlog.readTime}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveBlog(null)}
                aria-label="Close article"
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              {activeBlog.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
              {activeBlog.excerpt}
            </p>
            <div className="mt-5 pt-5 border-t border-slate-200 text-slate-700 text-sm sm:text-base leading-relaxed">
              {activeBlog.content}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {(activeBlog.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-600"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{activeBlog.author}</p>
                  <p className="text-xs text-slate-500">{activeBlog.authorRole}</p>
                </div>
              </div>
              <Link
                href="/doctors"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition w-fit"
              >
                Book a Consultation <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
