import fs from 'fs';
import path from 'path';
import { Calendar } from 'lucide-react';

export default function BlogsPage() {
  const filePath = path.join(process.cwd(), 'public', 'blog.json');
  const blogs = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf-8')) : [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Developer & Health Blogs</h1>
        <p className="text-slate-600 text-sm mt-2">
          Helpful technical Q&As carried over from the original Phudu app.
        </p>
      </div>

      {blogs.map((blog, idx) => (
        <article key={idx} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            <Calendar className="w-3.5 h-3.5" /> {blog.date}
          </div>
          <h2 className="text-xl font-bold text-slate-900">{blog.question}</h2>
          <p className="text-slate-600 text-sm leading-relaxed">{blog.answer}</p>
        </article>
      ))}
    </div>
  );
}
