'use client';

import { useCallback, useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import StatusBadge from '@/components/StatusBadge';
import { apiFetch } from '@/lib/api';
import toast from 'react-hot-toast';
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Loader2, Plus, Trash2, Users, CreditCard, Stethoscope, ShieldBan, ShieldCheck } from 'lucide-react';

const PIE_COLORS = ['#2563eb', '#10b981', '#f59e0b', '#6366f1', '#f43f5e'];

const EMPTY_DOCTOR = {
  name: '',
  image: '',
  education: '',
  speciality: '',
  experience: '',
  experienceYears: 5,
  registration: '',
  work: '',
  availability: ['Monday', 'Wednesday', 'Friday'],
  fee: 1000,
};

function AdminDashboardContent() {
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [payments, setPayments] = useState([]);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [loading, setLoading] = useState(true);

  const [newDoc, setNewDoc] = useState(EMPTY_DOCTOR);
  const [showAddDoc, setShowAddDoc] = useState(false);

  const loadAll = useCallback(async () => {
    try {
      const [statsRes, usersRes, docsRes, payRes] = await Promise.all([
        apiFetch('/admin/stats'),
        apiFetch('/admin/users'),
        apiFetch('/doctors?limit=50'),
        apiFetch('/payments'),
      ]);
      setStats(statsRes);
      setUsers(usersRes.users || []);
      setDoctors(docsRes.doctors || []);
      setPayments(payRes.payments || []);
      setTotalRevenue(payRes.totalRevenue || 0);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleRoleChange = async (userId, role) => {
    try {
      await apiFetch(`/admin/users/${userId}/role`, {
        method: 'PATCH',
        body: JSON.stringify({ role }),
      });
      toast.success('User role updated');
      loadAll();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleBlockToggle = async (userId, isBlocked) => {
    try {
      await apiFetch(`/admin/users/${userId}/block`, {
        method: 'PATCH',
        body: JSON.stringify({ isBlocked }),
      });
      toast.success(isBlocked ? 'User blocked' : 'User unblocked');
      loadAll();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/doctors', {
        method: 'POST',
        body: JSON.stringify({
          ...newDoc,
          experienceYears: Number(newDoc.experienceYears),
          fee: Number(newDoc.fee),
        }),
      });
      toast.success('Doctor added successfully');
      setNewDoc(EMPTY_DOCTOR);
      setShowAddDoc(false);
      loadAll();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDeleteDoctor = async (id) => {
    if (!confirm('Delete this doctor?')) return;
    try {
      await apiFetch(`/doctors/${id}`, { method: 'DELETE' });
      toast.success('Doctor deleted');
      loadAll();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center gap-2 text-slate-500">
        <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
        <span>Loading admin dashboard...</span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Admin Dashboard</h1>
        <p className="text-sm text-slate-600 mt-1">
          Full platform overview: manage users, roles, blocked accounts, doctors, and all payments.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { key: 'overview', label: 'Overview & Stats' },
          { key: 'users', label: `Users (${users.length})` },
          { key: 'doctors', label: `Doctors (${doctors.length})` },
          { key: 'payments', label: `Payments (${payments.length})` },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
              tab === t.key ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">Total Users</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats?.overview?.totalUsers || 0}</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <p className="text-xs font-semibold text-blue-600">Total Doctors</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats?.overview?.totalDoctors || 0}</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <p className="text-xs font-semibold text-indigo-600">Total Appointments</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats?.overview?.totalAppointments || 0}</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <p className="text-xs font-semibold text-emerald-600">Total Revenue</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-1">৳{stats?.overview?.totalRevenue || 0}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Bookings by Speciality</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats?.specialityStats || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="speciality" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="bookings" fill="#2563eb" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Status Breakdown</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats?.statusBreakdown || []}
                      dataKey="count"
                      nameKey="status"
                      outerRadius={90}
                      label
                    >
                      {(stats?.statusBreakdown || []).map((_, idx) => (
                        <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">User Management</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">User</th>
                  <th className="px-6 py-3">Auth</th>
                  <th className="px-6 py-3">Role</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Block / Unblock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u._id}>
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900">{u.name}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </td>
                    <td className="px-6 py-4 capitalize text-slate-600">{u.authProvider}</td>
                    <td className="px-6 py-4">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                      >
                        <option value="patient">patient</option>
                        <option value="doctor">doctor</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      {u.isBlocked ? (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">Blocked</span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Active</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleBlockToggle(u._id, !u.isBlocked)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                          u.isBlocked
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'border border-rose-200 text-rose-600 hover:bg-rose-50'
                        }`}
                      >
                        {u.isBlocked ? <ShieldCheck className="w-3.5 h-3.5" /> : <ShieldBan className="w-3.5 h-3.5" />}
                        {u.isBlocked ? 'Unblock' : 'Block'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'doctors' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              onClick={() => setShowAddDoc((v) => !v)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> {showAddDoc ? 'Close Form' : 'Add New Doctor'}
            </button>
          </div>

          {showAddDoc && (
            <form onSubmit={handleAddDoctor} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <input required placeholder="Doctor Name" value={newDoc.name} onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input required placeholder="Speciality (e.g. Cardiologist)" value={newDoc.speciality} onChange={(e) => setNewDoc({ ...newDoc, speciality: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input required placeholder="Education (e.g. MBBS, FCPS)" value={newDoc.education} onChange={(e) => setNewDoc({ ...newDoc, education: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input required placeholder="Registration No (e.g. REG-2001)" value={newDoc.registration} onChange={(e) => setNewDoc({ ...newDoc, registration: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input required placeholder="Workplace / Hospital" value={newDoc.work} onChange={(e) => setNewDoc({ ...newDoc, work: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input required placeholder="Experience Label (e.g. 8 years)" value={newDoc.experience} onChange={(e) => setNewDoc({ ...newDoc, experience: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input required type="number" min={0} placeholder="Years (Number)" value={newDoc.experienceYears} onChange={(e) => setNewDoc({ ...newDoc, experienceYears: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input required type="number" min={100} placeholder="Fee (BDT)" value={newDoc.fee} onChange={(e) => setNewDoc({ ...newDoc, fee: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input placeholder="Image URL (optional)" value={newDoc.image} onChange={(e) => setNewDoc({ ...newDoc, image: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <button type="submit" className="sm:col-span-2 lg:col-span-3 py-2.5 rounded-full bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 cursor-pointer">
                Save Doctor
              </button>
            </form>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-slate-900">All Doctors</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Speciality</th>
                    <th className="px-6 py-3">Reg No</th>
                    <th className="px-6 py-3">Fee</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {doctors.map((d) => (
                    <tr key={d._id}>
                      <td className="px-6 py-3 font-bold text-slate-900">{d.name}</td>
                      <td className="px-6 py-3 text-slate-600">{d.speciality}</td>
                      <td className="px-6 py-3 text-slate-500">{d.registration}</td>
                      <td className="px-6 py-3 font-bold">৳{d.fee}</td>
                      <td className="px-6 py-3 text-right">
                        <button onClick={() => handleDeleteDoctor(d._id)} className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'payments' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900">All Verified Payments</h2>
            </div>
            <span className="text-sm font-extrabold text-emerald-700">Total: ৳{totalRevenue}</span>
          </div>
          {payments.length === 0 ? (
            <div className="p-12 text-center text-slate-500">No verified payments yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-3">Patient</th>
                    <th className="px-6 py-3">Doctor</th>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Amount</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {payments.map((p) => (
                    <tr key={p._id}>
                      <td className="px-6 py-3">
                        <p className="font-bold text-slate-900">{p.patient?.name}</p>
                        <p className="text-xs text-slate-500">{p.patient?.email}</p>
                      </td>
                      <td className="px-6 py-3 text-slate-700">{p.doctor?.name}</td>
                      <td className="px-6 py-3 text-slate-600">{p.date} • {p.timeSlot}</td>
                      <td className="px-6 py-3 font-bold text-emerald-700">৳{p.fee}</td>
                      <td className="px-6 py-3"><StatusBadge value={p.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}
