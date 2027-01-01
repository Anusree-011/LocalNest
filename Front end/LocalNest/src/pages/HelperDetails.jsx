import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from '../lib/router';
import {
  ArrowLeft,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
} from '../components/Icons';
import { StatusBadge } from '../components/StatusBadge';
import { TIME_SLOTS } from '../data/constants';
import { useApp } from '../context/AppContext';
import { getHelperById } from '../services/helperService';
import { createBooking, getBookedSlots } from '../services/bookingService';
import {
  formatCurrency,
  getCategoryIcon,
  getCategoryLabel,
  getTodayInputValue,
} from '../utils/formatters';

export function HelperDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useApp();

  const [helper, setHelper] = useState(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(getTodayInputValue());
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [customerAddress, setCustomerAddress] = useState('');
  const [issueNote, setIssueNote] = useState('');
  const [bookedSlots, setBookedSlots] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getHelperById(id).then((data) => {
      if (active) {
        setHelper(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!id || !date) return;
    let active = true;
    getBookedSlots(id, date).then((slots) => {
      if (active) setBookedSlots(slots);
    });
    return () => {
      active = false;
    };
  }, [id, date, success]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!user) {
      navigate('/login');
      return;
    }

    if (!customerAddress.trim()) {
      setError('Please enter your service address.');
      return;
    }

    try {
      await createBooking({
        userId: user._id,
        helperId: helper._id,
        date,
        timeSlot,
        issueNote,
        customerAddress,
      });
      setSuccess(true);
      setIssueNote('');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <p className="py-12 text-center text-sm text-slate-500">Loading profile...</p>;
  }

  if (!helper) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-lg font-semibold text-slate-900">Helper not found</p>
        <Link
          to="/helpers"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Helpers
        </Link>
      </div>
    );
  }

  const Icon = getCategoryIcon(helper.category);

  return (
    <div className="space-y-6">
      <Link
        to={helper.isEmergency ? '/emergency' : '/helpers'}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {helper.isEmergency ? 'Emergency Services' : 'Helpers'}
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Profile card */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${
                  helper.isEmergency ? 'bg-rose-50 text-rose-600' : 'bg-teal-50 text-teal-700'
                }`}
              >
                <Icon className="h-8 w-8" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-slate-900">{helper.name}</h1>
                  {helper.isVerified && <BadgeCheck className="h-5 w-5 text-teal-600" />}
                </div>
                <p className="text-sm font-medium text-slate-500">
                  {getCategoryLabel(helper.category)} • {helper.town}
                </p>
              </div>
            </div>
            <StatusBadge value={helper.status} showDot />
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Phone className="h-3.5 w-3.5" />
                Phone Number
              </dt>
              <dd className="mt-1 text-base font-semibold text-slate-900">{helper.phone}</dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                Working Hours
              </dt>
              <dd className="mt-1 text-base font-semibold text-slate-900">{helper.workingHours}</dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 sm:col-span-2">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <MapPin className="h-3.5 w-3.5" />
                Address
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-900">{helper.address}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
                {helper.isEmergency ? 'Service Type' : 'Visiting Charge'}
              </p>
              <p className="text-xl font-bold text-slate-900">
                {helper.isEmergency ? 'Emergency / Public Care' : formatCurrency(helper.visitingCharge)}
              </p>
            </div>
            <a
              href={`tel:${helper.phone}`}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition ${
                helper.isEmergency ? 'bg-rose-600 hover:bg-rose-700' : 'bg-slate-900 hover:bg-slate-800'
              }`}
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </section>

        {/* Booking form */}
        {!helper.isEmergency ? (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="text-lg font-bold text-slate-900">Book a Time Slot</h2>
            <p className="mt-1 text-sm text-slate-500">
              Select a date and slot. Already-booked slots are automatically disabled.
            </p>

            {success && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-semibold">Booking request submitted!</p>
                  <Link to="/bookings" className="underline hover:text-emerald-950">
                    View in My Bookings
                  </Link>
                </div>
              </div>
            )}

            {error && (
              <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  Date
                </label>
                <input
                  type="date"
                  required
                  min={getTodayInputValue()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-sm font-medium text-slate-700">Time Slot</span>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isBooked = bookedSlots.includes(slot);
                    const isSelected = timeSlot === slot && !isBooked;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isBooked}
                        onClick={() => setTimeSlot(slot)}
                        className={`rounded-xl border px-2.5 py-2 text-xs font-medium transition ${
                          isBooked
                            ? 'cursor-not-allowed border-slate-100 bg-slate-100 text-slate-400 line-through'
                            : isSelected
                              ? 'border-teal-600 bg-teal-50 text-teal-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Your Address *
                </label>
                <input
                  type="text"
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="House name, road, landmark..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Issue Note (optional)
                </label>
                <textarea
                  rows={3}
                  value={issueNote}
                  onChange={(e) => setIssueNote(e.target.value)}
                  placeholder="Briefly describe what needs to be fixed..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-teal-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
              >
                {user ? 'Confirm Booking Request' : 'Sign in to Book'}
              </button>
            </form>
          </section>
        ) : (
          <section className="flex flex-col justify-between rounded-3xl border border-rose-200 bg-rose-50/70 p-6 sm:p-8">
            <div>
              <h2 className="text-lg font-bold text-rose-900">Emergency Information</h2>
              <p className="mt-2 text-sm leading-relaxed text-rose-800/90">
                Hospitals and pharmacies do not require slot bookings. Call directly to confirm emergency availability, duty doctor timings, or stock for urgent medicines.
              </p>
            </div>
            <div className="mt-6 rounded-2xl border border-rose-200 bg-white p-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">Coordinates</p>
              <p className="mt-1 font-mono text-xs text-slate-500">
                Lat {helper.location.coordinates[1]}, Lng {helper.location.coordinates[0]}
              </p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
