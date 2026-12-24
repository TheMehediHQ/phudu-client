import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import BlogsClient from '@/components/BlogsClient';

export const metadata = {
  title: 'Health Guides & Insights — Phudu',
  description:
    'Evidence-based articles from verified specialists covering preventive care, heart health, pediatrics, dermatology, nutrition, and mental wellness.',
};

export default function BlogsPage() {
  const filePath = path.join(process.cwd(), 'public', 'blog.json');
  const blogs = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf-8')) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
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

      <BlogsClient blogs={blogs} />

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
