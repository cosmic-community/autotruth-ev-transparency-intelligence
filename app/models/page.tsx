import { getEVModels } from '@/lib/cosmic';
import ModelCard from '@/components/ModelCard';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EV Models — AutoTruth',
  description: 'Browse individual Electric Vehicle models with sustainability analysis and transparency scores.',
};

export default async function ModelsPage() {
  const models = await getEVModels();

  const sorted = [...models].sort(
    (a, b) => (b.metadata?.lts_score ?? 0) - (a.metadata?.lts_score ?? 0)
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 sm:py-20 relative">
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-cyber-500/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">Vehicles</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-4">EV Models</h1>
          <p className="text-lg text-dark-300 max-w-2xl">
            Individual vehicle sustainability analysis. Each model is evaluated
            for lifecycle transparency including range, battery capacity, and environmental impact.
          </p>
        </div>
      </section>

      {/* Models grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sorted.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sorted.map((model) => (
                <ModelCard key={model.id} model={model} />
              ))}
            </div>
          ) : (
            <div className="glass-card p-16 text-center">
              <svg className="w-16 h-16 text-dark-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
              </svg>
              <h3 className="text-lg font-semibold text-dark-300 mb-2">No models found</h3>
              <p className="text-dark-500">Check back soon for EV model sustainability data.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}