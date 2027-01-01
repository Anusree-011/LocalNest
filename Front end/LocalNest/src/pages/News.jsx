import { useEffect, useState } from 'react';
import { NewsCard } from '../components/NewsCard';
import { NEWS_TAGS } from '../data/constants';
import { useApp } from '../context/AppContext';
import { getNews } from '../services/newsService';

export function News() {
  const { town } = useApp();
  const [tag, setTag] = useState('');
  const [items, setItems] = useState([]);

  useEffect(() => {
    let active = true;
    getNews({ town, tag }).then((list) => {
      if (active) setItems(list);
    });
    return () => {
      active = false;
    };
  }, [town, tag]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Local News & Civic Alerts
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Pinned notices and updates {town ? `for ${town}` : 'across all towns'}.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTag('')}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
            tag === ''
              ? 'border-teal-700 bg-teal-700 text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          All Updates
        </button>
        {NEWS_TAGS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTag(t)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              tag === t
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {items.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <NewsCard key={item._id} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
          No news articles match this filter right now.
        </div>
      )}
    </div>
  );
}
