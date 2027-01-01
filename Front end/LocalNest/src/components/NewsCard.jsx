import { MapPin, Pin } from './Icons';
import { StatusBadge } from './StatusBadge';
import { formatDate } from '../utils/formatters';

export function NewsCard({ item }) {
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-5 transition ${
        item.isPinned
          ? 'border-teal-200 bg-teal-50/40'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <StatusBadge value={item.tag} />
        {item.isPinned && (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-800">
            <Pin className="h-3.5 w-3.5" />
            Pinned
          </span>
        )}
      </div>

      <h3 className="mt-3 text-base font-semibold leading-snug text-slate-900">{item.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.summary}</p>

      <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" />
          {item.town}
        </span>
        <span>{formatDate(item.createdAt)}</span>
      </div>
    </article>
  );
}
