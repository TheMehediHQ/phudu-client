'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import DoctorCard from '@/components/DoctorCard';
import {
  ArrowRight,
  Baby,
  Bone,
  Brain,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  Ear,
  HeartPulse,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
} from 'lucide-react';

const SPECIALITIES = [
  { name: 'Cardiologist', icon: HeartPulse, color: 'text-rose-600 bg-rose-50 border-rose-100' },
  { name: 'Neurologist', icon: Brain, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
  { name: 'Pediatrician', icon: Baby, color: 'text-amber-600 bg-amber-50 border-amber-100' },
  { name: 'Orthopedic Surgeon', icon: Bone, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
  { name: 'Dermatologist', icon: Sparkles, color: 'text-purple-600 bg-purple-50 border-purple-100' },
  { name: 'General Physician', icon: Stethoscope, color: 'text-blue-600 bg-blue-50 border-blue-100' },
  { name: 'ENT Specialist', icon: Ear, color: 'text-cyan-600 bg-cyan-50 border-cyan-100' },
  { name: 'Gynecologist', icon: UserCheck, color: 'text-pink-600 bg-pink-50 border-pink-100' },
];

const STEPS = [
  {
    step: '01',
    icon: Search,
    title: 'Find Your Specialist',
    description: 'Browse verified doctors by speciality, experience, consultation day, or fee.',
  },
  {
    step: '02',
    icon: CalendarCheck,
    title: 'Pick an Available Slot',
    description: 'Choose a convenient date and time with real-time slot protection against conflicts.',
  },
  {
    step: '03',
    icon: CreditCard,
    title: 'Pay & Confirm Instantly',
    description: 'Complete secure online checkout and track your appointment from your dashboard.',
  },
];

const STATS = [
  { icon: '/images/success-doctor.png', value: '199+', label: 'Verified Doctors', sub: 'Across key specialities' },
  { icon: '/images/success-review.png', value: '467+', label: 'Patient Reviews', sub: 'Average 4.9/5 rating' },
  { icon: '/images/success-patients.png', value: '1,900+', label: 'Patients Served', sub: 'Booked seamlessly online' },
  { icon: '/images/success-staffs.png', value: '300+', label: 'Support Staff', sub: 'Dedicated care team' },
];

function DoctorCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm animate-pulse">
      <div className="aspect-[4/3] bg-slate-200" />
      <div className="p-5 space-y-3">
        <div className="flex gap-2">
          <div className="h-5 w-16 bg-slate-200 rounded-full" />
          <div className="h-5 w-20 bg-slate-200 rounded-full" />
        </div>
        <div className="h-5 w-2/3 bg-slate-200 rounded" />
        <div className="h-4 w-4/5 bg-slate-100 rounded" />
        <div className="pt-3 border-t border-slate-100 space-y-2">
          <div className="h-3 w-1/2 bg-slate-100 rounded" />
          <div className="h-3 w-3/4 bg-slate-100 rounded" />
        </div>
        <div className="pt-3 flex items-center justify-between">
          <div className="h-6 w-16 bg-slate-200 rounded" />
          <div className="h-9 w-28 bg-slate-200 rounded-full" />
        </div>
      </div>
    </div>
  );
}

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/40 to-slate-50 border border-slate-200/80 rounded-3xl p-6 sm:p-10 lg:p-14 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Trusted Healthcare Booking Platform
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Quality Healthcare,{' '}
              <span className="text-blue-600">Booked in Minutes.</span>
            </h1>
            <p className="mt-5 text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
              Find verified specialists across leading hospitals, choose a real-time available slot, pay securely online, and manage every appointment from one calm dashboard.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/doctors"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition shadow-sm hover:shadow"
              >
                Find a Doctor <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition"
              >
                Create Free Account
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Verified Specialists
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                No Double Booking
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Secure Online Payment
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
              <img
                src="/images/banner-img-1.png"
                alt="Doctor consulting with a patient"
                className="w-full h-72 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />
            </div>

            {/* Floating Trust Cards */}
            <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 left-5 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-lg">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                <Clock className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Instant Slot Confirmation</p>
                <p className="text-[11px] text-slate-500">Real-time doctor availability</p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 absolute top-5 -right-3 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-lg">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">4.9 / 5 Patient Rating</p>
                <p className="text-[11px] text-slate-500">1,900+ consultations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Speciality */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">
              Specialities
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Browse Care by Department
            </h2>
          </div>
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Explore all departments <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
          {SPECIALITIES.map(({ name, icon: Icon, color }) => (
            <Link
              key={name}
              href={`/doctors?speciality=${encodeURIComponent(name)}`}
              className="group bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex items-center gap-3.5 shadow-sm hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 transition"
            >
              <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition truncate">
                  {name}
                </p>
                <p className="text-xs text-slate-500">View doctors</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Doctors */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">
              Top Specialists
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Our Featured Doctors
            </h2>
            <p className="text-slate-600 text-sm mt-1.5 max-w-xl">
              Consult with experienced, verified physicians across leading hospitals in Bangladesh.
            </p>
          </div>
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 transition w-fit"
          >
            View All Doctors <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <DoctorCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl p-6 text-center text-sm">
            Could not load doctors right now: {error}
          </div>
        ) : doctors.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-slate-500">
            No doctors are available right now. Please check back shortly.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor._id} doctor={doctor} />
            ))}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">
            Simple Process
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            How Phudu Works
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Go from finding a specialist to confirming your appointment in three easy steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map(({ step, icon: Icon, title, description }) => (
            <div
              key={step}
              className="relative rounded-2xl bg-slate-50 border border-slate-200/80 p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-2xl font-extrabold text-slate-300">{step}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Success Stats */}
      <section className="text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">
          Trusted By Thousands
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Reliable Medical Care at Scale
        </h2>
        <p className="text-slate-600 text-sm mt-2 max-w-xl mx-auto">
          Connecting patients across Bangladesh with experienced doctors and transparent online scheduling.
        </p>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-2xl border border-slate-200 p-6 text-left shadow-sm hover:shadow-md transition"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                <img src={item.icon} alt={item.label} className="w-7 h-7 object-contain" />
              </div>
              <div className="text-3xl font-extrabold text-slate-900">{item.value}</div>
              <div className="text-sm font-bold text-slate-800 mt-1">{item.label}</div>
              <div className="text-xs text-slate-500 mt-0.5">{item.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-md">
        <div className="max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Ready to book your next consultation?
          </h2>
          <p className="mt-2.5 text-blue-100 text-sm sm:text-base">
            Join thousands of patients who trust Phudu for fast, dependable medical appointments and practical health guides.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-blue-700 font-bold text-sm hover:bg-blue-50 transition shadow-sm"
          >
            Book Appointment <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-500/30 border border-white/30 text-white font-semibold text-sm hover:bg-blue-500/50 transition"
          >
            Read Health Guides
          </Link>
        </div>
      </section>
    </div>
  );
}
