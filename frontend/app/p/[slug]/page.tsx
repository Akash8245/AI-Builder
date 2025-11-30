import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function fetchPublishedSite(slug: string) {
  const baseUrl =
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.BACKEND_URL ||
    'http://localhost:5100';

  const res = await fetch(`${baseUrl.replace(/\/$/, '')}/api/public/${slug}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    return null;
  }

  return res.json();
}

export default async function PublishedSite({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await fetchPublishedSite(slug);

  if (!data) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950">
      <iframe title={data.title} srcDoc={data.htmlContent} className="min-h-screen w-full border-0" />
    </main>
  );
}

