import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="inline-flex items-center gap-2.5 mb-5">
          <img src="/images/logo.png" alt="Phudu logo" className="w-8 h-8 object-contain" />
          <span className="text-2xl font-extrabold text-slate-900">Phudu</span>
        </div>
        <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
          Book verified doctors online, choose your preferred time slot, pay securely via Stripe, and track every appointment status in real time.
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-600 mb-6">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <Link href="/doctors" className="hover:text-blue-600 transition">Find Doctors</Link>
          <Link href="/blogs" className="hover:text-blue-600 transition">Blogs</Link>
          <Link href="/dashboard" className="hover:text-blue-600 transition">Dashboard</Link>
        </div>
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} Phudu Medical Appointment App. Full-stack project built with Next.js, Express, MongoDB & Stripe.
        </p>
      </div>
    </footer>
  );
}
