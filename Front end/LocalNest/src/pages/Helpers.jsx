import { useEffect, useState } from 'react';
import { useSearchParams } from '../lib/router';
import { Search, SlidersHorizontal } from '../components/Icons';
import { HelperCard } from '../components/HelperCard';
import { HELPER_STATUSES, SERVICE_CATEGORIES } from '../data/constants';
import { useApp } from '../context/AppContext';
import { getHelpers } from '../services/helperService';

const NON_EMERGENCY_CATEGORIES = SERVICE_CATEGORIES.filter((c) => !c.isEmergency);

export function Helpers() {
  const { town } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [status, setStatus] = useState('');
  const [helpers, setHelpers] = useState([]);

  useEffect(() => {
    const paramCat = searchParams.get('category') || '';
    const paramSearch = searchParams.get('search') || '';
    setCategory(paramCat);
    if (paramSearch) setSearch(paramSearch);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    getHelpers({ town, category, status, search, excludeEmergency: true }).then((list) => {
      if (active) setHelpers(list);
    });
    return () => {
      active = false;
    };
  }, [town, category, status, search]);

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    const nextParams = new URLSearchParams(searchParams);
    if (nextCategory) {
      nextParams.set('category', nextCategory);
    } else {
      nextParams.delete('category');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setStatus('');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Find Local Helpers
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {town ? `Showing service providers in ${town}.` : 'Showing service providers across all towns.'}
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="grid gap-3 md:grid-cols-[1fr_200px_180px_auto]">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, skill, or road..."
              className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
            />
          </div>

          <select
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-teal-500"
            aria-label="Filter by category"
          >
            <option value="">All Categories</option>
            {NON_EMERGENCY_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-teal-500"
            aria-label="Filter by availability"
          >
            <option value="">Any Status</option>
            {HELPER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Reset
          </button>
        </div>
      </div>

      <p className="text-sm font-medium text-slate-600">
        {helpers.length} {helpers.length === 1 ? 'helper' : 'helpers'} found
      </p>

      {helpers.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {helpers.map((helper) => (
            <HelperCard key={helper._id} helper={helper} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-semibold text-slate-800">No matching helpers found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing filters or selecting &quot;All Towns&quot; in the navbar.
          </p>
        </div>
      )}
    </div>
  );
}
