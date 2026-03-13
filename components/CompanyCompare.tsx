'use client';

import { useState } from 'react';
import type { EVCompany } from '@/types';
import { getScoreColor } from '@/types';

interface CompanyCompareProps {
  companies: EVCompany[];
}

export default function CompanyCompare({ companies }: CompanyCompareProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    const sorted = [...companies].sort((a, b) => (b.metadata?.lts_score ?? 0) - (a.metadata?.lts_score ?? 0));
    return sorted.slice(0, Math.min(3, sorted.length)).map((c) => c.id);
  });

  const toggleCompany = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : prev.length < 4 ? [...prev, id] : prev
    );
  };

  const selected = companies.filter((c) => selectedIds.includes(c.id));

  const categories = [
    { key: 'lts_score' as const, label: 'Overall LTS' },
    { key: 'manufacturing_score' as const, label: 'Manufacturing' },
    { key: 'battery_lifecycle_score' as const, label: 'Battery Lifecycle' },
    { key: 'carbon_offset_score' as const, label: 'Carbon Offset' },
    { key: 'energy_efficiency_score' as const, label: 'Energy Efficiency' },
  ];

  if (companies.length < 2) return null;

  return (
    <div className="space-y-6">
      {/* Company selector */}
      <div className="flex flex-wrap gap-2">
        {companies.map((company) => (
          <button
            key={company.id}
            onClick={() => toggleCompany(company.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedIds.includes(company.id)
                ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30'
                : 'bg-dark-800/40 text-dark-400 border border-dark-700/50 hover:border-dark-600/50 hover:text-dark-300'
            }`}
          >
            {company.metadata?.name || company.title}
          </button>
        ))}
      </div>

      {/* Comparison chart */}
      {selected.length >= 2 && (
        <div className="glass-card p-6 space-y-6">
          {categories.map((cat) => (
            <div key={cat.key} className="space-y-3">
              <h4 className="text-sm font-medium text-dark-300">{cat.label}</h4>
              <div className="space-y-2">
                {selected.map((company) => {
                  const score = (company.metadata?.[cat.key] as number | undefined) ?? 0;
                  const color = getScoreColor(score);

                  return (
                    <div key={company.id} className="flex items-center gap-3">
                      <span className="text-xs text-dark-400 w-28 flex-shrink-0 truncate">
                        {company.metadata?.name || company.title}
                      </span>
                      <div className="flex-1 h-3 rounded-full bg-dark-800/60 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700 ease-out"
                          style={{
                            width: `${score}%`,
                            backgroundColor: color,
                            boxShadow: `0 0 8px ${color}30`,
                          }}
                        />
                      </div>
                      <span className="text-sm font-bold w-8 text-right" style={{ color }}>
                        {score}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {selected.length < 2 && (
        <p className="text-sm text-dark-500 text-center py-8">Select at least 2 companies to compare</p>
      )}
    </div>
  );
}