import { getEVCompanies } from '@/lib/cosmic';
import CompanyCard from '@/components/CompanyCard';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EV Companies — AutoTruth',
  description: 'Explore EV manufacturer sustainability transparency scores and detailed analysis.',
};

export default async function CompaniesPage() {
  const companies = await getEVCompanies();

  const sorted = [...companies].sort(
    (a, b) => (b.metadata?.lts_score ?? 0) - (a.metadata?.lts_score ?? 0)
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 sm:py-20 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">Companies</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-4">EV Manufacturers</h1>
          <p className="text-lg text-dark-300 max-w-2xl">
            Comprehensive transparency analysis of Electric Vehicle companies.
            Each company is scored across manufacturing, battery lifecycle, carbon offsets, and energy efficiency.
          </p>
        </div>
      </section>

      {/* Companies grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sorted.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sorted.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          ) : (
            <div className="glass-card p-16 text-center">
              <svg className="w-16 h-16 text-dark-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <h3 className="text-lg font-semibold text-dark-300 mb-2">No companies found</h3>
              <p className="text-dark-500">Check back soon for EV company transparency data.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}