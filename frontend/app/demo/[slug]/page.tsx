'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { projectsAPI } from '@/lib/api';

export default function DemoPage() {
  return (
    <ProtectedRoute>
      <DemoContent />
    </ProtectedRoute>
  );
}

function DemoContent() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [messages, setMessages] = useState<{ role: string; message: string; createdAt?: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [publishLoading, setPublishLoading] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    fetchProject();
  }, [slug]);

  const fetchProject = async () => {
    try {
      const response = await projectsAPI.getOne(slug);
      setProject(response.data);
      setMessages(response.data.chatHistory || []);
      if (response.data.published && response.data.publishedSlug) {
        const origin = typeof window !== 'undefined' ? window.location.origin : '';
        setShareUrl(response.data.shareUrl || (origin ? `${origin}/p/${response.data.publishedSlug}` : ''));
      } else {
        setShareUrl('');
      }
    } catch (error) {
      console.error('Failed to fetch project:', error);
      alert('Project not found');
      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !project?._id) return;

    const userMessage = { role: 'user', message: chatInput.trim(), createdAt: new Date().toISOString() };
    setMessages((prev) => [...prev, userMessage]);
    setChatInput('');
    setChatLoading(true);
    setFeedback('');

    try {
      const response = await projectsAPI.chat(project._id, { instruction: userMessage.message });
      setProject((prev: any) => ({ ...prev, htmlContent: response.data.htmlContent }));
      setMessages(response.data.chatHistory || []);
    } catch (error: any) {
      console.error('Chat error', error);
      setFeedback(error.response?.data?.message || 'Failed to apply changes.');
      setMessages((prev) => prev.slice(0, -1)); // remove pending message
    } finally {
      setChatLoading(false);
    }
  };

  const handlePublish = async () => {
    if (!project?._id) return;
    setPublishLoading(true);
    setFeedback('');
    try {
      const response = await projectsAPI.publish(project._id);
      const url = response.data.shareUrl;
      setShareUrl(url);
      setProject((prev: any) => ({
        ...prev,
        published: true,
        publishedSlug: response.data.slug,
        lastPublishedAt: new Date().toISOString(),
      }));
      setShareUrl(response.data.shareUrl || shareUrl);
      setFeedback('Site published! Share the link below.');
    } catch (error: any) {
      console.error('Publish error', error);
      setFeedback(error.response?.data?.message || 'Publishing failed.');
    } finally {
      setPublishLoading(false);
    }
  };

  const cardClasses = useMemo(
    () => 'rounded-3xl border border-white/10 bg-white/5 backdrop-blur',
    []
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      </div>
    );
  }

  if (!project) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.2),_transparent_55%)]" />
      <div className="relative">
        <header className="border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-teal-200">Live canvas</p>
              <h1 className="text-2xl font-semibold">{project.title}</h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex rounded-full border border-white/10 p-1 text-sm">
                <button
                  onClick={() => setViewMode('preview')}
                  className={`px-4 py-2 rounded-full ${
                    viewMode === 'preview' ? 'bg-white text-slate-900' : 'text-slate-300'
                  }`}
                >
                  Preview
                </button>
                <button
                  onClick={() => setViewMode('code')}
                  className={`px-4 py-2 rounded-full ${
                    viewMode === 'code' ? 'bg-white text-slate-900' : 'text-slate-300'
                  }`}
                >
                  Code
                </button>
              </div>
              <Link
                href="/dashboard"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 hover:text-white"
              >
                ← Back to dashboard
              </Link>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto grid gap-6 px-6 py-8 lg:grid-cols-[1.8fr_0.9fr]">
          <div className={`${cardClasses} overflow-hidden`}>
            {viewMode === 'preview' ? (
              <iframe
                srcDoc={project.htmlContent}
                className="w-full h-[70vh] rounded-[28px] border border-white/5 bg-white"
                title="Website Preview"
              />
            ) : (
              <pre className="h-[70vh] overflow-auto rounded-[28px] bg-slate-900/80 p-6 text-sm text-slate-100">
                <code>{project.htmlContent}</code>
              </pre>
            )}
          </div>

          <div className="space-y-6">
            <div className={`${cardClasses} p-6 flex flex-col h-[42vh]`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">AI Design Partner</p>
                  <h2 className="text-xl font-semibold mt-2">Chat to refine</h2>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 mt-4">
                {messages.length === 0 && (
                  <p className="text-sm text-slate-400">
                    Ask for a new hero layout, tweak colors, add pricing tables, or rewrite copy. The AI will update the
                    preview instantly.
                  </p>
                )}
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`rounded-2xl px-4 py-3 text-sm ${
                      message.role === 'user' ? 'bg-white/10 text-white' : 'bg-emerald-400/10 text-emerald-200'
                    }`}
                  >
                    {message.message}
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendChat} className="mt-4 space-y-3">
                <textarea
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  rows={3}
                  placeholder="Example: Replace hero background with gradient and add CTA for preorders."
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:border-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={chatLoading || !chatInput.trim()}
                  className="w-full rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 py-2 text-sm font-semibold text-slate-900 disabled:opacity-50"
                >
                  {chatLoading ? 'Applying changes…' : 'Update site'}
                </button>
              </form>
            </div>

            <div className={`${cardClasses} p-6 space-y-4`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-blue-200">Publish</p>
                  <h3 className="text-lg font-semibold">
                    {project.published ? 'Live preview link' : 'Publish to a shareable link'}
                  </h3>
                </div>
              </div>
              {shareUrl ? (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm break-all">
                  <a href={shareUrl} target="_blank" rel="noreferrer" className="text-blue-300 underline">
                    {shareUrl}
                  </a>
                </div>
              ) : (
                <p className="text-sm text-slate-400">
                  Generate a public URL you can send to clients, teammates, or stakeholders for instant feedback.
                </p>
              )}
              <button
                onClick={handlePublish}
                disabled={publishLoading}
                className="w-full rounded-2xl border border-white/10 px-4 py-2 text-sm hover:border-white disabled:opacity-60"
              >
                {publishLoading ? 'Publishing…' : project.published ? 'Republish latest version' : 'Publish now'}
              </button>
              {feedback && <p className="text-xs text-slate-300">{feedback}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

