import { getInsights } from '@/lib/cosmic';
import InsightCard from '@/components/InsightCard';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Insights — AutoTruth',
  description: 'AI-powered sustainability insights, research articles, and analysis for the EV industry.',
};

export default async function InsightsPage() {
  const insights = await getInsights();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 sm:py-20 relative">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <span className="text-cyber-400 text-sm font-semibold uppercase tracking-wider">Research</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-4">Insights</h1>
          <p className="text-lg text-dark-300 max-w-2xl">
            AI-powered analysis, sustainability research, and industry trends
            to help you understand the EV transparency landscape.
          </p>
        </div>
      </section>

      {/* Insights grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {insights.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {insights.map((insight) => (
                <InsightCard key={insight.id} insight={insight} />
              ))}
            </div>
          ) : (
            <div className="glass-card p-16 text-center">
              <svg className="w-16 h-16 text-dark-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <h3 className="text-lg font-semibold text-dark-300 mb-2">No insights yet</h3>
              <p className="text-dark-500">Check back soon for AI-powered sustainability research.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}