// app/companies/[slug]/page.tsx
import { getEVCompany, getEVModelsByCompany, getMetafieldValue } from '@/lib/cosmic';
import { getScoreColor, getScoreLabel } from '@/types';
import ScoreGauge from '@/components/ScoreGauge';
import ScoreBar from '@/components/ScoreBar';
import ModelCard from '@/components/ModelCard';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = await getEVCompany(slug);
  if (!company) return { title: 'Company Not Found — AutoTruth' };
  return {
    title: `${company.metadata?.name || company.title} — AutoTruth`,
    description: company.metadata?.description || `Transparency analysis for ${company.title}`,
  };
}

export default async function CompanyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const company = await getEVCompany(slug);

  if (!company) {
    notFound();
  }

  const models = await getEVModelsByCompany(company.id);
  const score = company.metadata?.lts_score ?? 0;
  const color = getScoreColor(score);
  const reportStatus = getMetafieldValue(company.metadata?.report_status);
  const logo = company.metadata?.logo;

  const scoreCategories = [
    { label: 'Manufacturing', score: company.metadata?.manufacturing_score ?? 0 },
    { label: 'Battery Lifecycle', score: company.metadata?.battery_lifecycle_score ?? 0 },
    { label: 'Carbon Offset', score: company.metadata?.carbon_offset_score ?? 0 },
    { label: 'Energy Efficiency', score: company.metadata?.energy_efficiency_score ?? 0 },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 sm:py-20 relative">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-dark-500 mb-8">
            <Link href="/companies" className="hover:text-brand-400 transition-colors">Companies</Link>
            <span>/</span>
            <span className="text-dark-300">{company.metadata?.name || company.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row gap-10">
            {/* Left - Info */}
            <div className="flex-1">
              <div className="flex items-start gap-5 mb-6">
                <div className="w-20 h-20 rounded-2xl bg-dark-800/60 flex items-center justify-center overflow-hidden border border-dark-700/50 flex-shrink-0">
                  {logo?.imgix_url ? (
                    <img
                      src={`${logo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                      alt={company.metadata?.name || company.title}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl font-bold text-brand-400">
                      {(company.metadata?.name || company.title).charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white">
                    {company.metadata?.name || company.title}
                  </h1>
                  {reportStatus && (
                    <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-500/10 text-brand-400 border border-brand-500/20">
                      {reportStatus}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-dark-300 leading-relaxed mb-6">
                {company.metadata?.description || 'No description available.'}
              </p>

              {company.metadata?.website && (
                <a
                  href={company.metadata.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Visit Website
                </a>
              )}
            </div>

            {/* Right - Score */}
            <div className="glass-card p-8 lg:w-80 flex-shrink-0">
              <div className="flex justify-center mb-6">
                <ScoreGauge score={score} size={160} strokeWidth={10} label="Lifecycle Transparency Score" />
              </div>
              <div className="space-y-4">
                {scoreCategories.map((cat) => (
                  <ScoreBar key={cat.label} label={cat.label} score={cat.score} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Findings */}
      {company.metadata?.key_findings && (
        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card p-8">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Key Findings
              </h2>
              <div
                className="text-dark-300 leading-relaxed prose prose-invert prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: company.metadata.key_findings }}
              />
            </div>
          </div>
        </section>
      )}

      {/* Models */}
      {models.length > 0 && (
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              Vehicle Models ({models.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {models.map((model) => (
                <ModelCard key={model.id} model={model} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}