'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [state, setState] = useState({ loading: true, error: '', appointment: null });

  useEffect(() => {
    if (!sessionId) {
      setState({ loading: false, error: 'Missing Stripe session ID.', appointment: null });
      return;
    }

    apiFetch('/payments/verify-session', {
      method: 'POST',
      body: JSON.stringify({ sessionId }),
    })
      .then((data) => setState({ loading: false, error: '', appointment: data.appointment }))
      .catch((err) => setState({ loading: false, error: err.message, appointment: null }));
  }, [sessionId]);

  if (state.loading) {
    return (
      <div className="max-w-lg mx-auto my-20 p-10 bg-white rounded-3xl border border-slate-200 text-center space-y-3">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">Verifying payment with Stripe...</h2>
        <p className="text-sm text-slate-500">Please do not close this tab.</p>
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="max-w-lg mx-auto my-20 p-10 bg-white rounded-3xl border border-rose-200 text-center space-y-4">
        <XCircle className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">Verification Failed</h2>
        <p className="text-sm text-slate-600">{state.error}</p>
        <Link href="/dashboard/patient" className="inline-block px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold">
          Go to My Bookings
        </Link>
      </div>
    );
  }

  const appt = state.appointment;
  return (
    <div className="max-w-lg mx-auto my-20 p-10 bg-white rounded-3xl border border-emerald-200 shadow-sm text-center space-y-4">
      <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
      <h1 className="text-2xl font-extrabold text-slate-900">Payment Verified!</h1>
      <p className="text-sm text-slate-600">
        Your appointment with <strong>{appt?.doctor?.name}</strong> on <strong>{appt?.date}</strong> at <strong>{appt?.timeSlot}</strong> is now marked as <strong>Paid</strong> and waiting for doctor approval.
      </p>
      <div className="bg-slate-50 rounded-2xl p-4 text-sm text-left space-y-1 border border-slate-200">
        <div className="flex justify-between">
          <span className="text-slate-500">Amount Paid</span>
          <span className="font-bold text-slate-900">৳{appt?.fee} BDT</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Status</span>
          <span className="font-bold text-emerald-700">{appt?.status}</span>
        </div>
      </div>
      <Link href="/dashboard/patient" className="inline-block px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition">
        View My Bookings
      </Link>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-slate-500">Loading receipt...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
