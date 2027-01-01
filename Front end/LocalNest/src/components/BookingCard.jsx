import { Calendar, Clock, MapPin, FileText } from './Icons';
import { StatusBadge } from './StatusBadge';
import { getCategoryLabel } from '../utils/formatters';

export function BookingCard({ booking, helper, onStatusChange, mode = 'user' }) {
  const canCancel = mode === 'user' && (booking.status === 'pending' || booking.status === 'confirmed');

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            {helper ? helper.name : 'Local Service Helper'}
          </h3>
          <p className="text-sm text-slate-500">
            {helper ? `${getCategoryLabel(helper.category)} • ${helper.town}` : `Booking ID: ${booking._id}`}
          </p>
        </div>
        <StatusBadge value={booking.status} showDot />
      </div>

      <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-slate-400" />
          <span>{booking.date}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-slate-400" />
          <span>{booking.timeSlot}</span>
        </div>
        <div className="flex items-start gap-2 sm:col-span-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
          <span>{booking.customerAddress}</span>
        </div>
        {booking.issueNote && (
          <div className="flex items-start gap-2 sm:col-span-2">
            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <span>{booking.issueNote}</span>
          </div>
        )}
      </div>

      {(canCancel || mode === 'helper') && (
        <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-4">
          {canCancel && (
            <button
              type="button"
              onClick={() => onStatusChange?.(booking._id, 'cancelled')}
              className="rounded-lg border border-rose-200 px-3 py-1.5 text-sm font-medium text-rose-700 transition hover:bg-rose-50"
            >
              Cancel Booking
            </button>
          )}

          {mode === 'helper' && booking.status === 'pending' && (
            <>
              <button
                type="button"
                onClick={() => onStatusChange?.(booking._id, 'cancelled')}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => onStatusChange?.(booking._id, 'confirmed')}
                className="rounded-lg bg-teal-700 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-teal-800"
              >
                Accept
              </button>
            </>
          )}

          {mode === 'helper' && booking.status === 'confirmed' && (
            <button
              type="button"
              onClick={() => onStatusChange?.(booking._id, 'completed')}
              className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-emerald-800"
            >
              Mark Completed
            </button>
          )}
        </div>
      )}
    </article>
  );
}
