// app/insights/[slug]/page.tsx
import { getInsight } from '@/lib/cosmic';
import { getMetafieldValue } from '@/lib/cosmic';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = await getInsight(slug);
  if (!insight) return { title: 'Insight Not Found — AutoTruth' };
  return {
    title: `${insight.metadata?.title || insight.title} — AutoTruth`,
    description: insight.metadata?.content
      ? insight.metadata.content.replace(/<[^>]*>/g, '').substring(0, 160)
      : `Read the latest insight from AutoTruth.`,
  };
}

export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const insight = await getInsight(slug);

  if (!insight) {
    notFound();
  }

  const image = insight.metadata?.featured_image;
  const category = getMetafieldValue(insight.metadata?.category);
  const author = getMetafieldValue(insight.metadata?.author);
  const date = new Date(insight.created_at).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 sm:py-20 relative">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-dark-500 mb-8">
            <Link href="/insights" className="hover:text-brand-400 transition-colors">Insights</Link>
            <span>/</span>
            <span className="text-dark-300 truncate">{insight.metadata?.title || insight.title}</span>
          </nav>

          {/* Category */}
          {category && (
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-500/10 text-brand-400 border border-brand-500/20 mb-4">
              {category}
            </span>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight text-balance">
            {insight.metadata?.title || insight.title}
          </h1>

          {/* Meta */}
          <div className="flex items-center gap-4 text-sm text-dark-400">
            {author && (
              <span className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-brand-400">{author.charAt(0).toUpperCase()}</span>
                </div>
                {author}
              </span>
            )}
            <span>{date}</span>
          </div>
        </div>
      </section>

      {/* Featured image */}
      {image?.imgix_url && (
        <section className="pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card overflow-hidden rounded-2xl">
              <img
                src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
                alt={insight.metadata?.title || insight.title}
                width={800}
                height={400}
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="glass-card p-8 sm:p-12">
            {insight.metadata?.content ? (
              <div
                className="prose prose-invert prose-lg max-w-none
                  prose-headings:text-white prose-headings:font-bold
                  prose-p:text-dark-300 prose-p:leading-relaxed
                  prose-a:text-brand-400 prose-a:no-underline hover:prose-a:underline
                  prose-strong:text-white
                  prose-ul:text-dark-300 prose-ol:text-dark-300
                  prose-blockquote:border-brand-500/30 prose-blockquote:text-dark-300
                  prose-code:text-brand-300 prose-code:bg-dark-800/60 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded"
                dangerouslySetInnerHTML={{ __html: insight.metadata.content }}
              />
            ) : insight.content ? (
              <div
                className="prose prose-invert prose-lg max-w-none prose-p:text-dark-300 prose-headings:text-white"
                dangerouslySetInnerHTML={{ __html: insight.content }}
              />
            ) : (
              <p className="text-dark-400">No content available for this insight.</p>
            )}
          </article>

          {/* Back link */}
          <div className="mt-8 text-center">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Insights
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}