import { useEffect, useState } from 'react';
import { Link, useNavigate } from '../lib/router';
import { ArrowRight, Search, ShieldAlert, Sparkles } from '../components/Icons';
import { CategoryBar } from '../components/CategoryBar';
import { HelperCard } from '../components/HelperCard';
import { NewsCard } from '../components/NewsCard';
import { useApp } from '../context/AppContext';
import { getHelpers } from '../services/helperService';
import { getNews } from '../services/newsService';

export function Home() {
  const { town } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [helpers, setHelpers] = useState([]);
  const [emergency, setEmergency] = useState([]);
  const [news, setNews] = useState([]);

  useEffect(() => {
    let active = true;
    Promise.all([
      getHelpers({ town, excludeEmergency: true }),
      getHelpers({ town, emergencyOnly: true }),
      getNews({ town }),
    ]).then(([helperList, emergencyList, newsList]) => {
      if (!active) return;
      setHelpers(helperList.slice(0, 3));
      setEmergency(emergencyList.slice(0, 2));
      setNews(newsList.slice(0, 3));
    });
    return () => {
      active = false;
    };
  }, [town]);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    navigate(q ? `/helpers?search=${encodeURIComponent(q)}` : '/helpers');
  };

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-700 px-6 py-12 text-white shadow-sm sm:px-10 sm:py-16">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-teal-50 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            {town ? `Serving ${town}` : 'Serving all towns in Kasaragod'}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            Trusted local helpers, right in your neighbourhood.
          </h1>
          <p className="mt-4 text-base text-teal-50/90 sm:text-lg">
            Find available plumbers, electricians, mechanics, 24/7 hospitals, and town alerts in one simple place.
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-7 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-lg sm:flex-row"
          >
            <div className="flex flex-1 items-center gap-2.5 px-3">
              <Search className="h-5 w-5 shrink-0 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search plumber, electrician, mechanic..."
                className="w-full py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              Find Helpers
            </button>
          </form>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Browse by Service</h2>
            <p className="text-sm text-slate-500">Pick a category to see local professionals and emergency care.</p>
          </div>
        </div>
        <CategoryBar asLinks />
      </section>

      {/* Available helpers */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Helpers {town ? `in ${town}` : 'Near You'}
            </h2>
            <p className="text-sm text-slate-500">Check live availability and book a preferred time slot.</p>
          </div>
          <Link
            to="/helpers"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {helpers.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {helpers.map((helper) => (
              <HelperCard key={helper._id} helper={helper} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No helpers listed in {town} yet. Switch the town selector in the navbar to browse all towns.
          </div>
        )}
      </section>

      {/* Emergency quick access */}
      <section className="rounded-3xl border border-rose-100 bg-rose-50/50 p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Emergency & 24/7 Care</h2>
              <p className="text-sm text-slate-600">Quick contact numbers for hospitals and overnight pharmacies.</p>
            </div>
          </div>
          <Link
            to="/emergency"
            className="inline-flex items-center gap-1 text-sm font-semibold text-rose-700 hover:text-rose-800"
          >
            See all emergency services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {emergency.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {emergency.map((item) => (
              <HelperCard key={item._id} helper={item} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-600">No emergency listings found for {town}.</p>
        )}
      </section>

      {/* Local News */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Town Updates & Alerts</h2>
            <p className="text-sm text-slate-500">Civic notices, health camps, and local announcements.</p>
          </div>
          <Link
            to="/news"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            All news
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {news.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {news.map((item) => (
              <NewsCard key={item._id} item={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No news items posted for {town} yet.
          </div>
        )}
      </section>
    </div>
  );
}
