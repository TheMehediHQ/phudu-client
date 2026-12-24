import Link from 'next/link';
import { AlertCircle } from 'lucide-react';

export default function PaymentCancelPage() {
  return (
    <div className="max-w-lg mx-auto my-20 p-10 bg-white rounded-3xl border border-amber-200 shadow-sm text-center space-y-4">
      <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
      <h1 className="text-2xl font-extrabold text-slate-900">Payment Cancelled</h1>
      <p className="text-sm text-slate-600">
        Your payment was not completed. Your slot is still saved as <strong>Pending</strong> in your dashboard so you can retry payment anytime.
      </p>
      <Link
        href="/dashboard/patient"
        className="inline-block px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
      >
        Back to My Bookings
      </Link>
    </div>
  );
}
