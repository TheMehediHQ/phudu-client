'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';
import StatusBadge from '@/components/StatusBadge';
import { apiFetch } from '@/lib/api';
import toast from 'react-hot-toast';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Calendar, CreditCard, Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';

function PatientDashboardContent() {
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState(null);
  const [statusChart, setStatusChart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payingId, setPayingId] = useState(null);

  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({ date: '', timeSlot: '', reason: '' });

  const loadData = useCallback(async () => {
    try {
      const [apptRes, dashRes] = await Promise.all([
        apiFetch('/appointments/my'),
        apiFetch('/dashboard/patient'),
      ]);
      setAppointments(apptRes.appointments || []);
      setStats(dashRes.stats);
      setStatusChart(dashRes.statusChart || []);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handlePay = async (appointmentId) => {
    setPayingId(appointmentId);
    try {
      const data = await apiFetch('/payments/create-checkout-session', {
        method: 'POST',
        body: JSON.stringify({ appointmentId }),
      });
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      toast.error(err.message);
      setPayingId(null);
    }
  };

  const handleCancel = async (id) => {
    try {
      await apiFetch(`/appointments/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'Cancelled' }),
      });
      toast.success('Appointment cancelled');
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this appointment permanently?')) return;
    try {
      await apiFetch(`/appointments/${id}`, { method: 'DELETE' });
      toast.success('Appointment deleted');
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const openEdit = (appt) => {
    setEditing(appt);
    setEditForm({ date: appt.date, timeSlot: appt.timeSlot, reason: appt.reason });
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      await apiFetch(`/appointments/${editing._id}`, {
        method: 'PATCH',
        body: JSON.stringify(editForm),
      });
      toast.success('Appointment updated!');
      setEditing(null);
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center gap-2 text-slate-500">
        <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
        <span>Loading patient dashboard...</span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Patient Dashboard</h1>
          <p className="text-sm text-slate-600 mt-1">Manage your bookings, complete Stripe payments, and track status.</p>
        </div>
        <Link
          href="/doctors"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition w-fit"
        >
          <Plus className="w-4 h-4" /> Book New Appointment
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Total Bookings</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats?.total || 0}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold text-amber-600">Pending Payment</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats?.pending || 0}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold text-emerald-600">Completed Visits</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats?.completed || 0}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold text-blue-600">Total Paid</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">৳{stats?.totalSpent || 0}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Appointments by Status</h2>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={statusChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="status" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-slate-900">My Booking History</h2>
        </div>

        {appointments.length === 0 ? (
          <div className="p-12 text-center text-slate-500 space-y-3">
            <p>You have not booked any appointments yet.</p>
            <Link href="/doctors" className="inline-block px-5 py-2 rounded-full bg-blue-600 text-white text-sm font-semibold">
              Browse Doctors
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">Doctor</th>
                  <th className="px-6 py-3">Date & Slot</th>
                  <th className="px-6 py-3">Fee</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Payment</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {appointments.map((appt) => (
                  <tr key={appt._id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900">{appt.doctor?.name || 'Doctor'}</p>
                      <p className="text-xs text-slate-500">{appt.doctor?.speciality}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">{appt.date}</p>
                      <p className="text-xs text-slate-500">{appt.timeSlot}</p>
                    </td>
                    <td className="px-6 py-4 font-bold">৳{appt.fee}</td>
                    <td className="px-6 py-4"><StatusBadge value={appt.status} /></td>
                    <td className="px-6 py-4"><StatusBadge value={appt.paymentStatus} /></td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {appt.status === 'Pending' && appt.paymentStatus !== 'paid' && (
                          <>
                            <button
                              onClick={() => handlePay(appt._id)}
                              disabled={payingId === appt._id}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
                            >
                              {payingId === appt._id ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <CreditCard className="w-3.5 h-3.5" />
                              )}
                              Pay Online
                            </button>
                            <button
                              onClick={() => openEdit(appt)}
                              title="Edit appointment"
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleCancel(appt._id)}
                              title="Cancel appointment"
                              className="px-2.5 py-1.5 rounded-lg border border-amber-200 text-amber-700 text-xs font-semibold hover:bg-amber-50 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        {['Pending', 'Cancelled'].includes(appt.status) && (
                          <button
                            onClick={() => handleDelete(appt._id)}
                            title="Delete appointment"
                            className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form onSubmit={saveEdit} className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Edit Appointment</h3>
              <button type="button" onClick={() => setEditing(null)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Date</label>
              <input
                type="date"
                required
                value={editForm.date}
                onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Time Slot</label>
              <select
                value={editForm.timeSlot}
                onChange={(e) => setEditForm({ ...editForm, timeSlot: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {(editing.doctor?.timeSlots || [
                  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
                  '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
                ]).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Reason</label>
              <textarea
                rows={3}
                required
                value={editForm.reason}
                onChange={(e) => setEditForm({ ...editForm, reason: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-full border border-slate-300 text-sm font-semibold">
                Close
              </button>
              <button type="submit" className="px-5 py-2 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default function PatientDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={['patient', 'admin']}>
      <PatientDashboardContent />
    </ProtectedRoute>
  );
}
