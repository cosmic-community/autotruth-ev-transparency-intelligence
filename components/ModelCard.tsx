import Link from 'next/link';
import type { EVModel } from '@/types';
import { getScoreColor, getScoreLabel } from '@/types';

interface ModelCardProps {
  model: EVModel;
}

export default function ModelCard({ model }: ModelCardProps) {
  const score = model.metadata?.lts_score ?? 0;
  const color = getScoreColor(score);
  const label = getScoreLabel(score);
  const modelImage = model.metadata?.model_image;
  const company = model.metadata?.company;

  return (
    <Link href={`/models/${model.slug}`} className="block group">
      <div className="glass-card-hover overflow-hidden h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 bg-dark-800/40 overflow-hidden">
          {modelImage?.imgix_url ? (
            <img
              src={`${modelImage.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
              alt={model.metadata?.model_name || model.title}
              width={400}
              height={200}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-16 h-16 text-dark-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
              </svg>
            </div>
          )}

          {/* Score overlay */}
          <div className="absolute top-3 right-3 bg-dark-950/80 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-dark-700/50">
            <span className="text-lg font-bold" style={{ color }}>{score}</span>
            <span className="text-[10px] block text-center font-semibold uppercase tracking-wider" style={{ color }}>{label}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-1 group-hover:text-brand-400 transition-colors">
            {model.metadata?.model_name || model.title}
          </h3>

          {company && (
            <p className="text-sm text-dark-400 mb-3">
              by {company.metadata?.name || company.title || 'Unknown'}
            </p>
          )}

          <div className="mt-auto flex items-center gap-4 text-xs text-dark-400">
            {model.metadata?.model_year && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {model.metadata.model_year}
              </span>
            )}
            {model.metadata?.range_km != null && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {model.metadata.range_km} km
              </span>
            )}
            {model.metadata?.battery_capacity_kwh != null && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                {model.metadata.battery_capacity_kwh} kWh
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}