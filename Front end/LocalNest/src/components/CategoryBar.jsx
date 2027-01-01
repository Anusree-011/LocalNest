import { Link } from '../lib/router';
import { SERVICE_CATEGORIES } from '../data/constants';
import { getCategoryIcon } from '../utils/formatters';

export function CategoryBar({ selected = '', onSelect, asLinks = false }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
      {SERVICE_CATEGORIES.map((category) => {
        const Icon = getCategoryIcon(category.value);
        const isSelected = selected === category.value;
        const emergency = category.isEmergency;

        const baseClass = `group flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition ${
          isSelected
            ? emergency
              ? 'border-rose-300 bg-rose-50 text-rose-800 shadow-sm'
              : 'border-teal-300 bg-teal-50 text-teal-900 shadow-sm'
            : 'border-slate-200 bg-white text-slate-700 hover:border-teal-200 hover:bg-teal-50/40'
        }`;

        const iconClass = `flex h-10 w-10 items-center justify-center rounded-xl transition ${
          emergency
            ? isSelected
              ? 'bg-rose-600 text-white'
              : 'bg-rose-50 text-rose-600 group-hover:bg-rose-100'
            : isSelected
              ? 'bg-teal-700 text-white'
              : 'bg-slate-100 text-teal-700 group-hover:bg-teal-100'
        }`;

        const content = (
          <>
            <span className={iconClass}>
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold">{category.label}</span>
          </>
        );

        if (asLinks) {
          const target = emergency
            ? `/emergency?category=${category.value}`
            : `/helpers?category=${category.value}`;
          return (
            <Link key={category.value} to={target} className={baseClass}>
              {content}
            </Link>
          );
        }

        return (
          <button
            key={category.value}
            type="button"
            onClick={() => onSelect?.(isSelected ? '' : category.value)}
            className={baseClass}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}
