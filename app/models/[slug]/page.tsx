// app/models/[slug]/page.tsx
import { getEVModel } from '@/lib/cosmic';
import { getScoreColor, getScoreLabel } from '@/types';
import ScoreGauge from '@/components/ScoreGauge';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = await getEVModel(slug);
  if (!model) return { title: 'Model Not Found — AutoTruth' };
  return {
    title: `${model.metadata?.model_name || model.title} — AutoTruth`,
    description: model.metadata?.lifecycle_summary || `Sustainability analysis for ${model.title}`,
  };
}

export default async function ModelDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const model = await getEVModel(slug);

  if (!model) {
    notFound();
  }

  const score = model.metadata?.lts_score ?? 0;
  const color = getScoreColor(score);
  const scoreLabel = getScoreLabel(score);
  const modelImage = model.metadata?.model_image;
  const company = model.metadata?.company;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 sm:py-20 relative">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-cyber-500/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-dark-500 mb-8">
            <Link href="/models" className="hover:text-brand-400 transition-colors">Models</Link>
            <span>/</span>
            <span className="text-dark-300">{model.metadata?.model_name || model.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Image */}
            <div className="glass-card overflow-hidden">
              {modelImage?.imgix_url ? (
                <img
                  src={`${modelImage.imgix_url}?w=1200&h=700&fit=crop&auto=format,compress`}
                  alt={model.metadata?.model_name || model.title}
                  width={600}
                  height={350}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-80 flex items-center justify-center bg-dark-800/40">
                  <svg className="w-24 h-24 text-dark-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                {model.metadata?.model_name || model.title}
              </h1>

              {company && (
                <Link
                  href={`/companies/${company.slug}`}
                  className="inline-flex items-center gap-1 text-brand-400 hover:text-brand-300 transition-colors mb-6"
                >
                  by {company.metadata?.name || company.title}
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </Link>
              )}

              {/* Score */}
              <div className="glass-card p-6 mb-6">
                <div className="flex items-center gap-6">
                  <ScoreGauge score={score} size={100} strokeWidth={8} showLabel={false} />
                  <div>
                    <p className="text-sm text-dark-400">Lifecycle Transparency Score</p>
                    <p className="text-3xl font-bold mt-1" style={{ color }}>{score}</p>
                    <p className="text-sm font-semibold" style={{ color }}>{scoreLabel}</p>
                  </div>
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {model.metadata?.model_year != null && (
                  <div className="glass-card p-4 text-center">
                    <p className="text-xs text-dark-500 mb-1">Year</p>
                    <p className="text-lg font-bold text-white">{model.metadata.model_year}</p>
                  </div>
                )}
                {model.metadata?.range_km != null && (
                  <div className="glass-card p-4 text-center">
                    <p className="text-xs text-dark-500 mb-1">Range</p>
                    <p className="text-lg font-bold text-white">{model.metadata.range_km} <span className="text-sm text-dark-400">km</span></p>
                  </div>
                )}
                {model.metadata?.battery_capacity_kwh != null && (
                  <div className="glass-card p-4 text-center">
                    <p className="text-xs text-dark-500 mb-1">Battery</p>
                    <p className="text-lg font-bold text-white">{model.metadata.battery_capacity_kwh} <span className="text-sm text-dark-400">kWh</span></p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lifecycle Summary */}
      {model.metadata?.lifecycle_summary && (
        <section className="pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card p-8">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-cyber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Lifecycle Summary
              </h2>
              <div
                className="text-dark-300 leading-relaxed prose prose-invert prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: model.metadata.lifecycle_summary }}
              />
            </div>
          </div>
        </section>
      )}

      {/* Sustainability Highlights */}
      {model.metadata?.sustainability_highlights && (
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card p-8">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Sustainability Highlights
              </h2>
              <div
                className="text-dark-300 leading-relaxed prose prose-invert prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: model.metadata.sustainability_highlights }}
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}