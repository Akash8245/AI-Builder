'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { projectsAPI } from '@/lib/api';

interface Project {
  _id: string;
  title: string;
  prompt: string;
  slug: string;
  createdAt: string;
  published?: boolean;
  publishedSlug?: string;
  lastPublishedAt?: string;
  shareUrl?: string;
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [publishingId, setPublishingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await projectsAPI.getAll();
      setProjects(response.data);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
      setToast({ type: 'error', message: 'Unable to load projects.' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      await projectsAPI.delete(id);
      setProjects((prev) => prev.filter((p) => p._id !== id));
      setToast({ type: 'success', message: 'Project deleted.' });
    } catch (error) {
      console.error('Failed to delete project:', error);
      setToast({ type: 'error', message: 'Failed to delete project.' });
    }
  };

  const handlePublish = async (id: string) => {
    try {
      setPublishingId(id);
      const response = await projectsAPI.publish(id);
      setProjects((prev) =>
        prev.map((project) =>
          project._id === id
            ? {
                ...project,
                published: true,
                publishedSlug: response.data.slug,
                lastPublishedAt: new Date().toISOString(),
                shareUrl: response.data.shareUrl,
              }
            : project
        )
      );
      setToast({ type: 'success', message: 'Site published! Share link ready.' });
    } catch (error: any) {
      console.error('Publish error', error);
      setToast({ type: 'error', message: error.response?.data?.message || 'Publishing failed.' });
    } finally {
      setPublishingId(null);
    }
  };

  const handleCopy = async (slug?: string, url?: string) => {
    if ((!slug && !url) || typeof window === 'undefined') return;
    try {
      const share = url || `${window.location.origin}/p/${slug}`;
      await navigator.clipboard.writeText(share);
      setToast({ type: 'success', message: 'Link copied to clipboard.' });
    } catch {
      setToast({ type: 'error', message: 'Failed to copy link.' });
    }
  };

  const publishedCount = useMemo(() => projects.filter((p) => p.published).length, [projects]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.2),_transparent_50%)]" />
      <div className="relative">
        <header className="border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">NovaSites Studio</p>
              <h1 className="text-2xl font-semibold">Dashboard</h1>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-300">
              <span className="hidden md:inline">Hi, {user?.name}</span>
              <button
                onClick={logout}
                className="rounded-full border border-white/10 px-4 py-2 hover:border-white hover:text-white transition-colors"
              >
                Log out
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="rounded-3xl border border-white/10 bg-white/5 px-8 py-10">
              <p className="text-sm text-slate-400">Workspace status</p>
              <h2 className="text-3xl font-semibold mt-2">
                {projects.length === 0 ? 'No live sites yet' : `${projects.length} active site${projects.length > 1 ? 's' : ''}`}
              </h2>
              <p className="text-slate-300 mt-2">
                Generate a new concept or open a site to iterate with the AI design chat.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/dashboard/new"
                  className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 px-6 py-3 font-semibold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50"
                >
                  + Start new brief
                </Link>
                <button
                  onClick={fetchProjects}
                  className="rounded-2xl border border-white/10 px-6 py-3 text-sm text-slate-300 hover:text-white hover:border-white transition-colors"
                >
                  Refresh
                </button>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 px-8 py-10 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Insights</p>
                <div className="mt-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">Published</p>
                      <p className="text-2xl font-semibold">{publishedCount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Drafts</p>
                      <p className="text-2xl font-semibold">{projects.length - publishedCount}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
                💡 Tip: Publish from here or inside the editor. Every publish generates a shareable NovaSites link
                instantly.
              </div>
            </div>
          </div>

          {toast && (
            <div
              className={`rounded-2xl px-4 py-3 text-sm ${
                toast.type === 'success' ? 'bg-emerald-500/10 text-emerald-200' : 'bg-red-500/10 text-red-200'
              }`}
            >
              {toast.message}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-white" />
            </div>
          ) : projects.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/20 bg-white/5 px-10 py-16 text-center">
              <h3 className="text-2xl font-semibold">Your studio is empty</h3>
              <p className="text-slate-400 mt-3 max-w-xl mx-auto">
                Generate your first page and watch the AI craft layout, copy, and interactions in seconds.
              </p>
              <Link
                href="/dashboard/new"
                className="mt-8 inline-flex items-center rounded-2xl bg-white px-6 py-3 font-semibold text-slate-900"
              >
                Create first project
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => {
                const shareLink =
                  project.shareUrl ||
                  (typeof window !== 'undefined' && project.published && project.publishedSlug
                    ? `${window.location.origin}/p/${project.publishedSlug}`
                    : '');

                return (
                  <div key={project._id} className="rounded-3xl border border-white/10 bg-white/5 p-6 flex flex-col gap-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold">{project.title}</h3>
                        <p className="text-xs text-slate-400 mt-1">
                          Updated {new Date(project.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      {project.published && project.publishedSlug ? (
                        <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                          Live
                        </span>
                      ) : (
                        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                          Draft
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-300 line-clamp-3">{project.prompt}</p>
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={`/demo/${project.slug}`}
                        className="flex-1 rounded-2xl bg-white/10 px-4 py-2 text-center text-sm font-semibold hover:bg-white/20"
                      >
                        Open editor
                      </Link>
                      <button
                        onClick={() => handleDelete(project._id)}
                        className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-slate-300 hover:text-white hover:border-white transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4 space-y-3 text-sm">
                      {project.published && project.publishedSlug ? (
                        <>
                          <p className="text-slate-300">Shareable link ready</p>
                          <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs text-slate-400 break-all">
                            {shareLink || project.publishedSlug}
                          </div>
                          <div className="flex gap-2">
                            <a
                              href={`/p/${project.publishedSlug}`}
                              target="_blank"
                              rel="noreferrer"
                              className="flex-1 rounded-xl bg-white/10 px-3 py-2 text-center hover:bg-white/20"
                            >
                              View live
                            </a>
                            <button
                              onClick={() => handleCopy(project.publishedSlug, shareLink)}
                              className="rounded-xl border border-white/10 px-3 py-2 hover:border-white"
                            >
                              Copy
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="text-slate-300">Not published yet</p>
                          <p className="text-xs text-slate-500">
                            Publish to generate a live NovaSites URL you can share with clients.
                          </p>
                          <button
                            onClick={() => handlePublish(project._id)}
                            disabled={publishingId === project._id}
                            className="w-full rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-3 py-2 font-semibold text-slate-900 disabled:opacity-60"
                          >
                            {publishingId === project._id ? 'Publishing…' : 'Publish'}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

