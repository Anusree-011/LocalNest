import { Link } from '../lib/router';
import { Home } from './Icons';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white">
              <Home className="h-4 w-4" />
            </span>
            <span className="text-base font-bold tracking-tight">
              Local<span className="text-teal-700">Nest</span>
            </span>
          </Link>
          <p className="mt-2 max-w-sm text-sm text-slate-500">
            Trusted local helpers, 24/7 emergency contacts, and town updates for Kanhangad and nearby areas.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
          <Link to="/helpers" className="hover:text-teal-700">
            Find Helpers
          </Link>
          <Link to="/emergency" className="hover:text-teal-700">
            Emergency
          </Link>
          <Link to="/news" className="hover:text-teal-700">
            Local News
          </Link>
          <Link to="/bookings" className="hover:text-teal-700">
            My Bookings
          </Link>
          <Link to="/dashboard" className="hover:text-teal-700">
            Helper Portal
          </Link>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-slate-50 py-3">
        <p className="mx-auto max-w-6xl px-4 text-xs text-slate-500 sm:px-6">
          UI preview running on mock data (`src/data/`) — ready for Express/MongoDB API integration in `src/services/`.
        </p>
      </div>
    </footer>
  );
}
