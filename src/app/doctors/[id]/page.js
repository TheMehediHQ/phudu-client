'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/components/AuthProvider';
import toast from 'react-hot-toast';
import { ArrowLeft, Award, Calendar, Clock, Loader2, MapPin, ShieldCheck } from 'lucide-react';

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export default function DoctorDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const [doctor, setDoctor] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [date, setDate] = useState(todayIso());
  const [timeSlot, setTimeSlot] = useState('');
  const [reason, setReason] = useState('');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadDoctor = useCallback(async (selectedDate) => {
    try {
      const data = await apiFetch(`/doctors/${id}?date=${selectedDate}`);
      setDoctor(data.doctor);
      setBookedSlots(data.bookedSlots || []);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadDoctor(date);
  }, [loadDoctor, date]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) {
      toast('Please log in to book an appointment.');
      router.push(`/login?redirect=${encodeURIComponent(`/doctors/${id}`)}`);
      return;
    }

    if (!timeSlot) {
      toast.error('Please select an available time slot.');
      return;
    }

    if (reason.trim().length < 3) {
      toast.error('Please enter a brief reason for your visit.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await apiFetch('/appointments', {
        method: 'POST',
        body: JSON.stringify({
          doctorId: doctor._id,
          date,
          timeSlot,
          reason: reason.trim(),
        }),
      });
      toast.success(data.message || 'Appointment booked!');
      router.push(`/dashboard/${user.role === 'admin' ? 'admin' : 'patient'}`);
    } catch (err) {
      toast.error(err.message);
      loadDoctor(date);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center gap-2 text-slate-500">
        <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
        <span>Loading doctor profile...</span>
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div className="max-w-lg mx-auto my-20 p-8 bg-white rounded-2xl border border-slate-200 text-center">
        <h2 className="text-xl font-bold text-slate-900 mb-2">Doctor Not Found</h2>
        <p className="text-slate-600 text-sm mb-5">{error || 'The requested profile does not exist.'}</p>
        <Link href="/doctors" className="px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold">
          Back to Doctors
        </Link>
      </div>
    );
  }

  const slots = doctor.timeSlots?.length
    ? doctor.timeSlots
    : ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Link href="/doctors" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-blue-600">
        <ArrowLeft className="w-4 h-4" /> Back to all doctors
      </Link>

      {/* Doctor Profile Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="aspect-[4/4] rounded-2xl overflow-hidden bg-slate-100">
          <img
            src={doctor.image || '/images/doctor-sample.png'}
            alt={doctor.name}
            className="w-full h-full object-cover object-top"
            onError={(e) => {
              e.currentTarget.src = '/images/doctor-sample.png';
            }}
          />
        </div>

        <div className="md:col-span-2 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                {doctor.speciality}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                {doctor.experience} Experience
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900">{doctor.name}</h1>
            <p className="text-slate-600 mt-1">{doctor.education}</p>
            <p className="text-sm text-slate-600 mt-4 leading-relaxed">{doctor.bio}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-200 text-sm text-slate-700">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{doctor.work}</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Reg No: {doctor.registration}</span>
            </div>
            <div className="flex items-center gap-2 sm:col-span-2">
              <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Available: {(doctor.availability || []).join(', ')}</span>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between border border-slate-200">
            <span className="text-sm font-medium text-slate-600">Consultation Fee</span>
            <span className="text-2xl font-extrabold text-blue-600">৳{doctor.fee} BDT</span>
          </div>
        </div>
      </div>

      {/* Booking Form */}
      <form onSubmit={handleBook} className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Book an Appointment</h2>
            <p className="text-sm text-slate-500">
              Already-booked slots are disabled automatically to prevent double booking.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 w-fit">
            <ShieldCheck className="w-3.5 h-3.5" /> Server-verified availability
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Select Date</label>
            <input
              type="date"
              min={todayIso()}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setTimeSlot('');
              }}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Reason for Visit</label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Routine checkup, chest pain, skin rash..."
              required
              minLength={3}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5 mb-3">
            <Clock className="w-4 h-4 text-blue-600" /> Choose a Time Slot
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {slots.map((slot) => {
              const isBooked = bookedSlots.includes(slot);
              const isSelected = timeSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={isBooked}
                  onClick={() => setTimeSlot(slot)}
                  className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition cursor-pointer ${
                    isBooked
                      ? 'bg-slate-100 text-slate-400 border-slate-200 line-through cursor-not-allowed'
                      : isSelected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-blue-500 hover:text-blue-600'
                  }`}
                >
                  {slot} {isBooked ? '(Booked)' : ''}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto px-8 py-3 rounded-full bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition disabled:opacity-50 inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {user ? 'Book Slot (Proceed to Pay in Dashboard)' : 'Log In to Book Slot'}
        </button>
      </form>
    </div>
  );
}
