import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Clock, User } from 'lucide-react';

export const metadata = {
  title: 'Health Guides & Insights — Phudu',
  description:
    'Evidence-based articles from verified specialists covering preventive care, heart health, pediatrics, dermatology, and mental wellness.',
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

export default function BlogsPage() {
  const filePath = path.join(process.cwd(), 'public', 'blog.json');
  const blogs = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf-8')) : [];
  const [featured, ...articles] = blogs;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <header className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          Phudu Health Library
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Health Guides & Medical Insights
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
          Practical, doctor-authored articles to help you make informed decisions about everyday wellness, prevention, and specialist care.
        </p>
      </header>

      {/* Featured Article */}
      {featured && (
        <article className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-3xl p-7 sm:p-10 shadow-md">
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
          <p className="mt-3 text-blue-100 text-sm sm:text-base leading-relaxed max-w-3xl">
            {featured.excerpt}
          </p>
          <p className="mt-4 text-white/90 text-sm leading-relaxed max-w-4xl border-t border-white/15 pt-4">
            {featured.content}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{featured.author}</p>
                <p className="text-xs text-blue-100">{featured.authorRole}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {(featured.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-semibold text-white"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      )}

      {/* Articles Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((blog) => (
          <article
            key={blog.id || blog.title}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition flex flex-col"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                {blog.category}
              </span>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(blog.date)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {blog.readTime}
                </span>
              </div>
            </div>

            <h2 className="text-xl font-bold text-slate-900 leading-snug">
              {blog.title}
            </h2>
            <p className="text-sm font-medium text-slate-600 mt-2">
              {blog.excerpt}
            </p>
            <p className="text-sm text-slate-500 leading-relaxed mt-3 mb-5">
              {blog.content}
            </p>

            <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-slate-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">{blog.author}</p>
                  <p className="text-[11px] text-slate-500 truncate">{blog.authorRole}</p>
                </div>
              </div>
              <div className="flex flex-wrap justify-end gap-1.5">
                {(blog.tags || []).slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-full bg-slate-100 text-[11px] font-medium text-slate-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="bg-white border border-slate-200 rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-sm">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">
            Need personalized medical advice?
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            These articles are for general guidance. Book a consultation with a verified Phudu specialist for tailored care.
          </p>
        </div>
        <Link
          href="/doctors"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition shrink-0"
        >
          Find a Doctor <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
