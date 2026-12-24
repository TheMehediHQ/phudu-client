'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import DoctorCard from '@/components/DoctorCard';
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck, CalendarCheck } from 'lucide-react';

export default function HomePage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/doctors?limit=6&sort=exp_desc')
      .then((data) => setDoctors(data.doctors || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    { icon: '/images/success-doctor.png', value: '199+', label: 'Verified Doctors' },
    { icon: '/images/success-review.png', value: '467+', label: 'Total Reviews' },
    { icon: '/images/success-patients.png', value: '1900+', label: 'Happy Patients' },
    { icon: '/images/success-staffs.png', value: '300+', label: 'Medical Staff' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-slate-50 border border-slate-200 rounded-3xl px-6 sm:px-10 py-12 text-center shadow-sm">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          Verified Specialists • Online Slot Booking • Stripe Checkout
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight">
          Dependable Care, Backed by Trusted Professionals.
        </h1>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
          Browse experienced doctors by speciality, pick an available date and time slot without double booking, pay securely online, and track your appointment status.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-sm"
          >
            Find a Doctor <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition"
          >
            <CalendarCheck className="w-4 h-4 text-blue-600" />
            My Dashboard
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <img
            src="/images/banner-img-1.png"
            alt="Trusted medical consultation"
            className="w-full h-64 sm:h-72 object-cover rounded-2xl border border-slate-200"
          />
          <div className="bg-blue-600 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between text-left">
            <div>
              <h2 className="text-2xl font-bold mb-3">How Phudu Works</h2>
              <ul className="space-y-3 text-sm text-blue-50">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>Search & filter specialists by name, speciality, day, or fee.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>Select an open slot (server prevents double booking).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>Pay safely via Stripe Sandbox with server-side verification.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>Doctor approves & completes; Admin oversees users & payments.</span>
                </li>
              </ul>
            </div>
            <Link
              href="/register"
              className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white text-blue-700 font-bold text-sm hover:bg-blue-50 transition w-fit"
            >
              Create Free Patient Account
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900">Our Best Doctors</h2>
            <p className="text-slate-600 text-sm mt-1">
              Live data loaded directly from MongoDB via Express REST API.
            </p>
          </div>
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
          >
            View All Doctors <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16 text-slate-500 gap-2">
            <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
            <span>Loading doctors...</span>
          </div>
        ) : error ? (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl p-6 text-center text-sm">
            Could not load doctors right now: {error}
          </div>
        ) : doctors.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-slate-500">
            No doctors found yet. Run the backend seed script to add sample doctors.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor._id} doctor={doctor} />
            ))}
          </div>
        )}
      </section>

      {/* Success Stats */}
      <section className="text-center">
        <h2 className="text-3xl font-extrabold text-slate-900">We Provide Best Medical Services</h2>
        <p className="text-slate-600 text-sm mt-2 max-w-xl mx-auto">
          Connecting patients across Bangladesh with experienced doctors and reliable online booking.
        </p>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((item) => (
            <div key={item.label} className="bg-white rounded-2xl border border-slate-200 p-6 text-left shadow-sm">
              <img src={item.icon} alt={item.label} className="w-10 h-10 object-contain mb-4" />
              <div className="text-3xl font-extrabold text-slate-900">{item.value}</div>
              <div className="text-sm font-medium text-slate-500 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
