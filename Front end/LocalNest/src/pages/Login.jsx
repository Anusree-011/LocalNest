import { useState } from 'react';
import { Link, useNavigate } from '../lib/router';
import { Home } from '../components/Icons';
import { useApp } from '../context/AppContext';

export function Login() {
  const { login, switchDemoRole } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await login({ email, password });
      navigate(user.role === 'helper' ? '/dashboard' : '/');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDemo = (role) => {
    switchDemoRole(role);
    navigate(role === 'helper' ? '/dashboard' : '/');
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-8">
      <div className="flex flex-col items-center text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-700 text-white">
          <Home className="h-5 w-5" />
        </span>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">Sign in to LocalNest</h1>
        <p className="mt-1 text-sm text-slate-500">
          Use your email or phone number to manage bookings.
        </p>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Email or Phone</label>
          <input
            type="text"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="anusree@localnest.in"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
        >
          Sign in
        </button>
      </form>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <p className="mb-2.5 text-center text-xs font-medium text-slate-500 uppercase">
          Quick UI preview (mock accounts)
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleDemo('user')}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Demo User
          </button>
          <button
            type="button"
            onClick={() => handleDemo('helper')}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Demo Helper
          </button>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-slate-600">
        New to LocalNest?{' '}
        <Link to="/register" className="font-semibold text-teal-700 hover:text-teal-800">
          Create an account
        </Link>
      </p>
    </div>
  );
}
