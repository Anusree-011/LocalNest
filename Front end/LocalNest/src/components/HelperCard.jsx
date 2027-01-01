import { Link } from '../lib/router';
import { BadgeCheck, Clock, MapPin, Phone } from './Icons';
import { StatusBadge } from './StatusBadge';
import { formatCurrency, getCategoryIcon, getCategoryLabel } from '../utils/formatters';

export function HelperCard({ helper }) {
  const Icon = getCategoryIcon(helper.category);

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-teal-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
              helper.isEmergency ? 'bg-rose-50 text-rose-600' : 'bg-teal-50 text-teal-700'
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-base font-semibold text-slate-900">{helper.name}</h3>
              {helper.isVerified && (
                <BadgeCheck className="h-4 w-4 shrink-0 text-teal-600" title="Verified" />
              )}
            </div>
            <p className="text-sm text-slate-500">{getCategoryLabel(helper.category)}</p>
          </div>
        </div>

        <StatusBadge value={helper.status} showDot />
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
          <span>{helper.address}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 shrink-0 text-slate-400" />
          <span>{helper.workingHours}</span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
            {helper.isEmergency ? 'Service Type' : 'Visiting Charge'}
          </p>
          <p className="text-sm font-semibold text-slate-900">
            {helper.isEmergency ? 'Emergency Care' : formatCurrency(helper.visitingCharge)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${helper.phone}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <Link
            to={`/helpers/${helper._id}`}
            className={`inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-medium text-white transition ${
              helper.isEmergency
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-teal-700 hover:bg-teal-800'
            }`}
          >
            {helper.isEmergency ? 'Details' : 'Book'}
          </Link>
        </div>
      </div>
    </article>
  );
}
