'use client';

import { useCallback, useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import StatusBadge from '@/components/StatusBadge';
import { apiFetch } from '@/lib/api';
import toast from 'react-hot-toast';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Check, CheckCheck, Loader2, Stethoscope, X } from 'lucide-react';

function DoctorDashboardContent() {
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState(null);
  const [statusChart, setStatusChart] = useState([]);
  const [profile, setProfile] = useState(null);
  const [feeInput, setFeeInput] = useState('');
  const [bioInput, setBioInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [apptRes, dashRes] = await Promise.all([
        apiFetch('/appointments/doctor'),
        apiFetch('/dashboard/doctor'),
      ]);
      setAppointments(apptRes.appointments || []);
      setStats(dashRes.stats);
      setStatusChart(dashRes.statusChart || []);

      try {
        const profRes = await apiFetch('/doctors/me/profile');
        setProfile(profRes.doctor);
        setFeeInput(String(profRes.doctor.fee));
        setBioInput(profRes.doctor.bio || '');
      } catch {
        setProfile(null);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateStatus = async (id, status) => {
    try {
      await apiFetch(`/appointments/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      toast.success(`Appointment marked as ${status}`);
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!profile) return;
    setSavingProfile(true);
    try {
      await apiFetch(`/doctors/${profile._id}`, {
        method: 'PATCH',
        body: JSON.stringify({ fee: Number(feeInput), bio: bioInput }),
      });
      toast.success('Doctor profile updated!');
      loadData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingProfile(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center gap-2 text-slate-500">
        <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
        <span>Loading doctor dashboard...</span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Doctor Dashboard</h1>
        <p className="text-sm text-slate-600 mt-1">
          Review paid bookings, confirm or decline appointments, and update your profile.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Total Appointments</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats?.total || 0}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold text-blue-600">Awaiting Approval (Paid)</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats?.paid || 0}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold text-emerald-600">Completed</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats?.completed || 0}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold text-indigo-600">Total Earnings</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">৳{stats?.totalEarnings || 0}</p>
        </div>
      </div>

      {/* Chart + Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Appointment Pipeline</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="status" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Stethoscope className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">My Profile</h2>
          </div>
          {profile ? (
            <form onSubmit={handleSaveProfile} className="space-y-3">
              <p className="text-sm font-bold text-slate-800">{profile.name}</p>
              <p className="text-xs text-slate-500">{profile.speciality} • {profile.registration}</p>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Consultation Fee (BDT)</label>
                <input
                  type="number"
                  min={100}
                  required
                  value={feeInput}
                  onChange={(e) => setFeeInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Bio</label>
                <textarea
                  rows={3}
                  value={bioInput}
                  onChange={(e) => setBioInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={savingProfile}
                className="w-full py-2 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
              >
                {savingProfile ? 'Saving...' : 'Update Profile'}
              </button>
            </form>
          ) : (
            <p className="text-sm text-slate-500">
              No doctor profile is linked to this account yet. Ask an Admin to link your doctor listing.
            </p>
          )}
        </div>
      </div>

      {/* Appointments Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Incoming Patient Appointments</h2>
        </div>

        {appointments.length === 0 ? (
          <div className="p-12 text-center text-slate-500">No appointments assigned to you yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">Patient</th>
                  <th className="px-6 py-3">Date & Slot</th>
                  <th className="px-6 py-3">Reason</th>
                  <th className="px-6 py-3">Payment</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {appointments.map((appt) => (
                  <tr key={appt._id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900">{appt.patient?.name}</p>
                      <p className="text-xs text-slate-500">{appt.patient?.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">{appt.date}</p>
                      <p className="text-xs text-slate-500">{appt.timeSlot}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-600 max-w-xs truncate">{appt.reason}</td>
                    <td className="px-6 py-4"><StatusBadge value={appt.paymentStatus} /></td>
                    <td className="px-6 py-4"><StatusBadge value={appt.status} /></td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {appt.status === 'Paid' && (
                          <>
                            <button
                              onClick={() => updateStatus(appt._id, 'Approved')}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" /> Approve
                            </button>
                            <button
                              onClick={() => updateStatus(appt._id, 'Cancelled')}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-rose-200 text-rose-600 text-xs font-semibold hover:bg-rose-50 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" /> Decline
                            </button>
                          </>
                        )}
                        {appt.status === 'Approved' && (
                          <button
                            onClick={() => updateStatus(appt._id, 'Completed')}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                          >
                            <CheckCheck className="w-3.5 h-3.5" /> Mark Complete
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
    </div>
  );
}

export default function DoctorDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={['doctor']}>
      <DoctorDashboardContent />
    </ProtectedRoute>
  );
}
