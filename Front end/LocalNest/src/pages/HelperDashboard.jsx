import { useEffect, useState } from 'react';
import { Briefcase, CheckCircle2 } from '../components/Icons';
import { BookingCard } from '../components/BookingCard';
import { StatusBadge } from '../components/StatusBadge';
import { HELPER_STATUSES, SERVICE_CATEGORIES, TOWNS } from '../data/constants';
import { useApp } from '../context/AppContext';
import { getBookingsByHelper, updateBookingStatus } from '../services/bookingService';
import {
  getHelperByUserId,
  registerHelper,
  updateHelperStatus,
} from '../services/helperService';

const NON_EMERGENCY = SERVICE_CATEGORIES.filter((c) => !c.isEmergency);

export function HelperDashboard() {
  const { user, switchDemoRole } = useApp();
  const [profile, setProfile] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  const [form, setForm] = useState({
    name: user?.name || '',
    category: 'plumber',
    phone: user?.phone || '',
    town: user?.town || 'Kanhangad',
    address: '',
    visitingCharge: 250,
    workingHours: '9:00 AM - 6:00 PM',
  });

  const loadDashboard = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const helperProfile = await getHelperByUserId(user._id);
    setProfile(helperProfile);
    if (helperProfile) {
      const list = await getBookingsByHelper(helperProfile._id);
      setBookings(list);
    } else {
      setBookings([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadDashboard();
  }, [user]);

  const handleToggleStatus = async (status) => {
    if (!profile) return;
    const updated = await updateHelperStatus(profile._id, status);
    setProfile(updated);
    setNotice(`Availability updated to "${status}".`);
  };

  const handleBookingStatus = async (bookingId, nextStatus) => {
    await updateBookingStatus(bookingId, nextStatus);
    loadDashboard();
  };

  const handleRegisterProfile = async (e) => {
    e.preventDefault();
    const created = await registerHelper({
      ...form,
      userId: user._id,
    });
    setProfile(created);
    setNotice('Helper profile created!');
  };

  if (!user || (user.role !== 'helper' && user.role !== 'admin')) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <Briefcase className="mx-auto h-10 w-10 text-teal-700" />
        <h1 className="mt-4 text-xl font-bold text-slate-900">Helper Portal</h1>
        <p className="mt-2 text-sm text-slate-500">
          Switch to a helper account to toggle your live availability and manage incoming bookings.
        </p>
        <button
          type="button"
          onClick={() => switchDemoRole('helper')}
          className="mt-6 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
        >
          Preview as Demo Helper (Rajesh)
        </button>
      </div>
    );
  }

  if (loading) {
    return <p className="py-12 text-center text-sm text-slate-500">Loading helper dashboard...</p>;
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">Set up your helper profile</h1>
        <p className="mt-1 text-sm text-slate-500">
          Complete your work details so residents in your town can find and book you.
        </p>

        <form onSubmit={handleRegisterProfile} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Display Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-500"
            >
              {NON_EMERGENCY.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Phone</label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Town</label>
            <select
              value={form.town}
              onChange={(e) => setForm({ ...form, town: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-500"
            >
              {TOWNS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-700">Service Address</label>
            <input
              type="text"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Road, junction, or town landmark..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Visiting Charge (₹)
            </label>
            <input
              type="number"
              min="0"
              value={form.visitingCharge}
              onChange={(e) => setForm({ ...form, visitingCharge: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Working Hours</label>
            <input
              type="text"
              value={form.workingHours}
              onChange={(e) => setForm({ ...form, workingHours: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-500"
            />
          </div>
          <button
            type="submit"
            className="sm:col-span-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
          >
            Create Helper Profile
          </button>
        </form>
      </div>
    );
  }

  const pendingCount = bookings.filter((b) => b.status === 'pending').length;
  const confirmedCount = bookings.filter((b) => b.status === 'confirmed').length;
  const completedCount = bookings.filter((b) => b.status === 'completed').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900">{profile.name}</h1>
            <StatusBadge value={profile.status} showDot />
          </div>
          <p className="mt-1 text-sm text-slate-500 capitalize">
            {profile.category} • {profile.town} • {profile.workingHours}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {HELPER_STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleToggleStatus(s)}
              className={`rounded-xl border px-3.5 py-2 text-sm font-medium transition ${
                profile.status === s
                  ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          {notice}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500 uppercase">Pending Requests</p>
          <p className="mt-2 text-3xl font-bold text-amber-600">{pendingCount}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500 uppercase">Confirmed Jobs</p>
          <p className="mt-2 text-3xl font-bold text-teal-700">{confirmedCount}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500 uppercase">Completed</p>
          <p className="mt-2 text-3xl font-bold text-emerald-700">{completedCount}</p>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Incoming Bookings</h2>
        {bookings.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {bookings.map((booking) => (
              <BookingCard
                key={booking._id}
                booking={booking}
                helper={profile}
                mode="helper"
                onStatusChange={handleBookingStatus}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
            No bookings assigned to your profile yet.
          </div>
        )}
      </section>
    </div>
  );
}
