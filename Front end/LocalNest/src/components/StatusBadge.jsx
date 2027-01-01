const STYLES = {
  // Helper statuses
  'Available Now': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Busy: 'bg-amber-50 text-amber-700 border-amber-200',
  Offline: 'bg-slate-100 text-slate-600 border-slate-200',

  // Booking statuses
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  confirmed: 'bg-teal-50 text-teal-700 border-teal-200',
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200',

  // News tags
  'Civic Alert': 'bg-amber-50 text-amber-800 border-amber-200',
  Health: 'bg-rose-50 text-rose-700 border-rose-200',
  Event: 'bg-sky-50 text-sky-700 border-sky-200',
  'Local News': 'bg-slate-100 text-slate-700 border-slate-200',
};

const DOT_STYLES = {
  'Available Now': 'bg-emerald-500',
  Busy: 'bg-amber-500',
  Offline: 'bg-slate-400',
  pending: 'bg-amber-500',
  confirmed: 'bg-teal-500',
  completed: 'bg-emerald-500',
  cancelled: 'bg-rose-500',
};

export function StatusBadge({ value, showDot = false }) {
  const style = STYLES[value] || 'bg-slate-100 text-slate-700 border-slate-200';
  const dotStyle = DOT_STYLES[value];
  const label = value ? value.charAt(0).toUpperCase() + value.slice(1) : '';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${style}`}
    >
      {showDot && dotStyle && (
        <span className={`h-1.5 w-1.5 rounded-full ${dotStyle}`} aria-hidden="true" />
      )}
      {label}
    </span>
  );
}
