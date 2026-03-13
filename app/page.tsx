import HeroSection from '@/components/HeroSection';
import CompanyCard from '@/components/CompanyCard';
import ModelCard from '@/components/ModelCard';
import InsightCard from '@/components/InsightCard';
import CompanyCompare from '@/components/CompanyCompare';
import { getEVCompanies, getEVModels, getInsights } from '@/lib/cosmic';
import Link from 'next/link';

export default async function HomePage() {
  const [companies, models, insights] = await Promise.all([
    getEVCompanies(),
    getEVModels(),
    getInsights(),
  ]);

  const topCompanies = [...companies]
    .sort((a, b) => (b.metadata?.lts_score ?? 0) - (a.metadata?.lts_score ?? 0))
    .slice(0, 3);

  const topModels = models.slice(0, 3);
  const latestInsights = insights.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <HeroSection />

      {/* Top Companies */}
      {topCompanies.length > 0 && (
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">Rankings</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Top Rated Companies</h2>
                <p className="text-dark-400 mt-2 max-w-lg">
                  EV manufacturers ranked by their Lifecycle Transparency Score
                </p>
              </div>
              <Link
                href="/companies"
                className="hidden sm:flex items-center gap-2 text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors"
              >
                View all
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topCompanies.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Company Comparison */}
      {companies.length >= 2 && (
        <section className="py-20 bg-dark-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="text-cyber-400 text-sm font-semibold uppercase tracking-wider">Analysis</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Compare Companies</h2>
              <p className="text-dark-400 mt-2 max-w-lg">
                Side-by-side transparency score comparison across manufacturers
              </p>
            </div>

            <CompanyCompare companies={companies} />
          </div>
        </section>
      )}

      {/* Featured Models */}
      {topModels.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">Vehicles</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">EV Models</h2>
                <p className="text-dark-400 mt-2 max-w-lg">
                  Individual vehicle sustainability analysis and metrics
                </p>
              </div>
              <Link
                href="/models"
                className="hidden sm:flex items-center gap-2 text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors"
              >
                View all
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topModels.map((model) => (
                <ModelCard key={model.id} model={model} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Insights */}
      {latestInsights.length > 0 && (
        <section className="py-20 bg-dark-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-cyber-400 text-sm font-semibold uppercase tracking-wider">Research</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Latest Insights</h2>
                <p className="text-dark-400 mt-2 max-w-lg">
                  AI-powered analysis and sustainability research
                </p>
              </div>
              <Link
                href="/insights"
                className="hidden sm:flex items-center gap-2 text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors"
              >
                View all
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestInsights.map((insight) => (
                <InsightCard key={insight.id} insight={insight} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-12 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Driving Transparency in the EV Industry
              </h2>
              <p className="text-dark-300 max-w-xl mx-auto mb-8">
                AutoTruth empowers consumers, investors, and regulators with data-driven insights
                to make informed decisions about EV sustainability.
              </p>
              <Link
                href="/companies"
                className="inline-flex px-8 py-4 rounded-xl bg-gradient-to-r from-brand-500 to-cyber-500 text-dark-950 font-semibold hover:from-brand-400 hover:to-cyber-400 transition-all duration-300 shadow-lg shadow-brand-500/25"
              >
                Start Exploring
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}