import { useEffect, useState } from 'react';
import { useSearchParams } from '../lib/router';
import { PhoneCall, ShieldAlert } from '../components/Icons';
import { HelperCard } from '../components/HelperCard';
import { useApp } from '../context/AppContext';
import { getHelpers } from '../services/helperService';

export function Emergency() {
  const { town } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [items, setItems] = useState([]);

  useEffect(() => {
    setCategory(searchParams.get('category') || '');
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    getHelpers({ town, category, emergencyOnly: true }).then((list) => {
      if (active) setItems(list);
    });
    return () => {
      active = false;
    };
  }, [town, category]);

  const setFilter = (next) => {
    setCategory(next);
    setSearchParams(next ? { category: next } : {}, { replace: true });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-rose-200 bg-gradient-to-r from-rose-700 to-rose-600 p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <ShieldAlert className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">Emergency Services</h1>
              <p className="mt-1 text-sm text-rose-100">
                24/7 hospitals and pharmacies {town ? `in ${town}` : 'across all towns'}.
              </p>
            </div>
          </div>

          <a
            href="tel:108"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-rose-700 shadow-sm transition hover:bg-rose-50"
          >
            <PhoneCall className="h-4 w-4" />
            Ambulance: 108
          </a>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { value: '', label: 'All Emergency' },
          { value: 'hospital', label: 'Hospitals' },
          { value: 'pharmacy', label: 'Pharmacies' },
        ].map((tab) => (
          <button
            key={tab.value || 'all'}
            type="button"
            onClick={() => setFilter(tab.value)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              category === tab.value
                ? 'border-rose-600 bg-rose-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {items.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <HelperCard key={item._id} helper={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
          No emergency contacts listed for {town}. Choose &quot;All Towns&quot; in the navbar to view all listings.
        </div>
      )}
    </div>
  );
}
