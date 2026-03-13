import Link from 'next/link';
import type { Insight } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

interface InsightCardProps {
  insight: Insight;
}

export default function InsightCard({ insight }: InsightCardProps) {
  const image = insight.metadata?.featured_image;
  const category = getMetafieldValue(insight.metadata?.category);
  const author = getMetafieldValue(insight.metadata?.author);
  const date = new Date(insight.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Link href={`/insights/${insight.slug}`} className="block group">
      <div className="glass-card-hover overflow-hidden h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 bg-dark-800/40 overflow-hidden">
          {image?.imgix_url ? (
            <img
              src={`${image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
              alt={insight.metadata?.title || insight.title}
              width={400}
              height={200}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-500/10 to-cyber-500/10">
              <svg className="w-12 h-12 text-dark-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
          )}

          {/* Category */}
          {category && (
            <div className="absolute top-3 left-3">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-brand-500/20 text-brand-300 backdrop-blur-sm border border-brand-500/20">
                {category}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-400 transition-colors line-clamp-2">
            {insight.metadata?.title || insight.title}
          </h3>

          {insight.metadata?.content && (
            <p className="text-sm text-dark-400 line-clamp-2 mb-4 flex-1">
              {insight.metadata.content.replace(/<[^>]*>/g, '').substring(0, 150)}...
            </p>
          )}

          <div className="flex items-center gap-3 text-xs text-dark-500 mt-auto pt-3 border-t border-dark-800/50">
            {author && <span>{author}</span>}
            <span>{date}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}