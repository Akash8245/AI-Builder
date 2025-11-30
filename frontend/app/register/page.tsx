'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }

    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await register(name.trim(), email.trim(), password);
      router.push('/dashboard');
    } catch (err: any) {
      console.error('Registration error:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Registration failed. Please check your connection and try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.25),_transparent_45%)]" />
      <div className="relative grid lg:grid-cols-[1.1fr_0.9fr] min-h-screen">
        <div className="flex flex-col justify-between px-10 md:px-20 py-16 border-r border-white/5">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">Invite-only beta</p>
            <h1 className="text-4xl md:text-5xl font-semibold mt-6 leading-tight">
              Every idea deserves a beautiful landing page. Let the AI studio build it with you.
            </h1>
            <p className="text-slate-300 mt-6 text-lg max-w-2xl">
              NovaSites turns prompts into fully responsive HTML/CSS/JS, lets you iterate with a chat interface, and
              publishes to a shareable link instantly.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-slate-400">Average turnaround</p>
              <p className="text-3xl font-semibold mt-2 text-white">37 seconds</p>
              <p className="text-xs text-slate-500 mt-2">Full hero, copy + interactions generated in one shot.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-slate-400">Deployment</p>
              <p className="text-3xl font-semibold mt-2 text-white">One-click publish</p>
              <p className="text-xs text-slate-500 mt-2">Share a live subdomain or export code when ready.</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center px-6 py-16">
          <div className="w-full max-w-md space-y-8 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
            <div className="space-y-2 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">Create account</p>
              <h2 className="text-3xl font-semibold">Claim your AI studio</h2>
              <p className="text-slate-400 text-sm">Collaborative editor, AI chat, instant publishing & more.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="rounded-2xl border border-red-500/50 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label htmlFor="name" className="text-sm text-slate-300">
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-white focus:outline-none"
                  placeholder="Ava Mitchell"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm text-slate-300">
                  Work email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-white focus:outline-none"
                  placeholder="you@brand.com"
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
                <p className="text-xs text-slate-500">Minimum 6 characters</p>
              </div>

              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="text-sm text-slate-300">
                  Confirm password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-white focus:outline-none"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 py-3 font-semibold text-slate-900 shadow-lg shadow-emerald-400/30 hover:shadow-emerald-400/50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Creating your studio…' : 'Create workspace'}
              </button>
            </form>

            <p className="text-center text-sm text-slate-400">
              Already building with us?{' '}
              <Link href="/login" className="font-semibold text-white">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

