'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { projectsAPI } from '@/lib/api';

export default function NewProjectPage() {
  return (
    <ProtectedRoute>
      <NewProjectContent />
    </ProtectedRoute>
  );
}

function NewProjectContent() {
  const [prompt, setPrompt] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await projectsAPI.create({
        prompt: prompt.trim(),
        title: title.trim() || undefined,
      });
      router.push(`/demo/${response.data.slug}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create project. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(244,63,94,0.18),_transparent_55%)]" />
      <div className="relative max-w-5xl mx-auto px-6 py-12 space-y-8">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-400 text-sm hover:text-white">
          <span>←</span> Back to dashboard
        </Link>
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-1">
          <div className="rounded-[28px] bg-slate-950/70 p-10 backdrop-blur">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-pink-200">New concept</p>
              <h1 className="text-4xl font-semibold">Brief the AI studio</h1>
              <p className="text-slate-300">
                The more context you provide about voice, layout, and goals, the more precise the results. The AI will
                generate a full hero, sections, and interactions instantly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6">
              {error && (
                <div className="rounded-2xl border border-red-500/50 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="title" className="text-sm text-slate-300">
                    Project name
                  </label>
                  <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-white focus:outline-none"
                    placeholder="Nova Coffee launch"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="prompt" className="text-sm text-slate-300">
                  Describe what you need *
                </label>
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  required
                  rows={8}
                  className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-white placeholder:text-slate-400 focus:border-white focus:outline-none"
                  placeholder="Example: Landing page for a craft coffee subscription. Hero with story, showcase tasting notes, menu grid, testimonials, newsletter signup. Mood: warm, editorial, tactile textures."
                />
                <p className="text-xs text-slate-500">Include tone, sections, CTAs, color palettes, and any inspiration.</p>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  type="submit"
                  disabled={loading || !prompt.trim()}
                  className="flex-1 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 px-6 py-3 font-semibold shadow-lg shadow-rose-500/30 hover:shadow-rose-500/50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? 'Generating layout…' : 'Generate website'}
                </button>
                <Link
                  href="/dashboard"
                  className="rounded-2xl border border-white/10 px-6 py-3 text-sm text-slate-300 hover:text-white hover:border-white transition-colors"
                >
                  Cancel
                </Link>
              </div>
            </form>

            <div className="mt-8 grid gap-4 md:grid-cols-2 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-slate-400">Include details like</p>
                <ul className="mt-2 list-disc list-inside space-y-1">
                  <li>Brand story / mission</li>
                  <li>Key sections & CTA</li>
                  <li>Visual direction & typography</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-slate-400">The AI will return</p>
                <ul className="mt-2 list-disc list-inside space-y-1">
                  <li>Responsive HTML/CSS/JS page</li>
                  <li>On-brand copy suggestions</li>
                  <li>Interactive preview + share link</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

