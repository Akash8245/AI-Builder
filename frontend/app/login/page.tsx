'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password');
      return;
    }

    setLoading(true);

    try {
      await login(email.trim(), password);
      router.push('/dashboard');
    } catch (err: any) {
      console.error('Login error:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Login failed. Please check your credentials and try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(79,70,229,0.25),_transparent_45%)]" />
      <div className="relative grid lg:grid-cols-2 min-h-screen">
        <div className="hidden lg:flex flex-col justify-between border-r border-white/5 px-16 py-20">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-200">NovaSites OS</p>
            <h1 className="text-4xl font-semibold mt-8 leading-tight">
              Ship marketing sites your team is proud of—in minutes, not sprints.
            </h1>
          </div>
          <div className="space-y-6 text-slate-300">
            <div>
              <p className="text-3xl font-semibold text-white">4.9/5</p>
              <p className="text-sm text-slate-400">Founder satisfaction</p>
            </div>
            <div className="rounded-3xl border border-white/10 p-6">
              <p className="text-sm text-indigo-200">Product update</p>
              <p className="text-slate-200 mt-3">
                “Prompt the AI like you would a designer. It remembers every detail and keeps your brand voice on point.”
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center px-6 py-16">
          <div className="w-full max-w-md space-y-8 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
            <div className="space-y-2 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-blue-300">Welcome back</p>
              <h2 className="text-3xl font-semibold">Sign in to your studio</h2>
              <p className="text-slate-400 text-sm">
                Manage projects, refine designs, and publish new pages instantly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="rounded-2xl border border-red-500/50 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm text-slate-300">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-white focus:outline-none"
                  placeholder="you@novasites.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="text-sm text-slate-300">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-white focus:outline-none"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 py-3 font-semibold text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Signing you in…' : 'Enter workspace'}
              </button>
            </form>

            <p className="text-center text-sm text-slate-400">
              New to NovaSites?{' '}
              <Link href="/register" className="font-semibold text-white">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

