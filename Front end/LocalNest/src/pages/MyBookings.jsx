import { useEffect, useState } from 'react';
import { Link } from '../lib/router';
import { CalendarX2 } from '../components/Icons';
import { BookingCard } from '../components/BookingCard';
import { BOOKING_STATUSES } from '../data/constants';
import { useApp } from '../context/AppContext';
import { getBookingsByUser, updateBookingStatus } from '../services/bookingService';
import { getHelpers } from '../services/helperService';

export function MyBookings() {
  const { user } = useApp();
  const [bookings, setBookings] = useState([]);
  const [helperMap, setHelperMap] = useState({});
  const [statusFilter, setStatusFilter] = useState('');

  const loadData = async () => {
    if (!user) return;
    const [bookingList, helpers] = await Promise.all([
      getBookingsByUser(user._id),
      getHelpers(),
    ]);
    const map = {};
    helpers.forEach((h) => {
      map[h._id] = h;
    });
    setHelperMap(map);
    setBookings(bookingList);
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const handleStatusChange = async (bookingId, nextStatus) => {
    await updateBookingStatus(bookingId, nextStatus);
    loadData();
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <CalendarX2 className="mx-auto h-10 w-10 text-slate-400" />
        <h1 className="mt-4 text-xl font-bold text-slate-900">Sign in to view your bookings</h1>
        <p className="mt-2 text-sm text-slate-500">
          Track pending, confirmed, and completed service requests.
        </p>
        <Link
          to="/login"
          className="mt-6 inline-flex rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Go to Sign in
        </Link>
      </div>
    );
  }

  const visibleBookings = statusFilter
    ? bookings.filter((b) => b.status === statusFilter)
    : bookings;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Bookings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage service requests submitted by {user.name}.
          </p>
        </div>

        <Link
          to="/helpers"
          className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
        >
          Book a Helper
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setStatusFilter('')}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
            statusFilter === ''
              ? 'border-teal-700 bg-teal-700 text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          All ({bookings.length})
        </button>
        {BOOKING_STATUSES.map((s) => {
          const count = bookings.filter((b) => b.status === s).length;
          return (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium capitalize transition ${
                statusFilter === s
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {s} ({count})
            </button>
          );
        })}
      </div>

      {visibleBookings.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleBookings.map((booking) => (
            <BookingCard
              key={booking._id}
              booking={booking}
              helper={helperMap[booking.helperId]}
              mode="user"
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
          No bookings found in this category yet.
        </div>
      )}
    </div>
  );
}
