import Link from 'next/link';
import type { EVCompany } from '@/types';
import { getScoreColor, getScoreLabel, getMetafieldValue } from '@/lib/cosmic';
import { getScoreColor as getColor, getScoreLabel as getLabel } from '@/types';

interface CompanyCardProps {
  company: EVCompany;
}

export default function CompanyCard({ company }: CompanyCardProps) {
  const score = company.metadata?.lts_score ?? 0;
  const color = getColor(score);
  const label = getLabel(score);
  const reportStatus = getMetafieldValue(company.metadata?.report_status);
  const logo = company.metadata?.logo;

  return (
    <Link href={`/companies/${company.slug}`} className="block group">
      <div className="glass-card-hover p-6 h-full">
        <div className="flex items-start justify-between mb-4">
          {/* Logo */}
          <div className="w-14 h-14 rounded-xl bg-dark-800/60 flex items-center justify-center overflow-hidden border border-dark-700/50">
            {logo?.imgix_url ? (
              <img
                src={`${logo.imgix_url}?w=112&h=112&fit=crop&auto=format,compress`}
                alt={company.metadata?.name || company.title}
                width={56}
                height={56}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-xl font-bold text-brand-400">
                {(company.metadata?.name || company.title).charAt(0)}
              </span>
            )}
          </div>

          {/* Score badge */}
          <div className="flex flex-col items-end">
            <div
              className="text-2xl font-bold"
              style={{ color }}
            >
              {score}
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color }}>
              {label}
            </span>
          </div>
        </div>

        {/* Name */}
        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-brand-400 transition-colors">
          {company.metadata?.name || company.title}
        </h3>

        {/* Status */}
        {reportStatus && (
          <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-brand-500/10 text-brand-400 border border-brand-500/20 mb-3">
            {reportStatus}
          </span>
        )}

        {/* Description */}
        <p className="text-sm text-dark-400 line-clamp-2 mb-4">
          {company.metadata?.description || 'No description available.'}
        </p>

        {/* Score bars (mini) */}
        <div className="space-y-2">
          {[
            { label: 'Manufacturing', value: company.metadata?.manufacturing_score ?? 0 },
            { label: 'Battery', value: company.metadata?.battery_lifecycle_score ?? 0 },
            { label: 'Carbon Offset', value: company.metadata?.carbon_offset_score ?? 0 },
            { label: 'Energy', value: company.metadata?.energy_efficiency_score ?? 0 },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="text-[10px] text-dark-500 w-20 flex-shrink-0">{item.label}</span>
              <div className="flex-1 h-1 rounded-full bg-dark-800/60 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${item.value}%`,
                    backgroundColor: getColor(item.value),
                  }}
                />
              </div>
              <span className="text-[10px] font-medium text-dark-400 w-6 text-right">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}