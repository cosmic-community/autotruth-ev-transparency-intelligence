export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicMedia {
  url: string;
  imgix_url: string;
}

export interface EVCompany extends CosmicObject {
  type: 'ev-companies';
  metadata: {
    name?: string;
    logo?: CosmicMedia;
    description?: string;
    lts_score?: number;
    manufacturing_score?: number;
    battery_lifecycle_score?: number;
    carbon_offset_score?: number;
    energy_efficiency_score?: number;
    report_status?: string;
    key_findings?: string;
    website?: string;
  };
}

export interface EVModel extends CosmicObject {
  type: 'ev-models';
  metadata: {
    model_name?: string;
    company?: EVCompany;
    model_image?: CosmicMedia;
    model_year?: string | number;
    lts_score?: number;
    range_km?: number;
    battery_capacity_kwh?: number;
    lifecycle_summary?: string;
    sustainability_highlights?: string;
  };
}

export interface Insight extends CosmicObject {
  type: 'insights';
  metadata: {
    title?: string;
    content?: string;
    featured_image?: CosmicMedia;
    category?: string;
    author?: string;
  };
}

export type ScoreLevel = 'excellent' | 'good' | 'average' | 'poor' | 'critical';

export function getScoreLevel(score: number): ScoreLevel {
  if (score >= 80) return 'excellent';
  if (score >= 65) return 'good';
  if (score >= 50) return 'average';
  if (score >= 35) return 'poor';
  return 'critical';
}

export function getScoreColor(score: number): string {
  const level = getScoreLevel(score);
  switch (level) {
    case 'excellent': return '#00e688';
    case 'good': return '#22d3ee';
    case 'average': return '#facc15';
    case 'poor': return '#fb923c';
    case 'critical': return '#f87171';
  }
}

export function getScoreLabel(score: number): string {
  const level = getScoreLevel(score);
  switch (level) {
    case 'excellent': return 'Excellent';
    case 'good': return 'Good';
    case 'average': return 'Average';
    case 'poor': return 'Poor';
    case 'critical': return 'Critical';
  }
}

export function getScoreClassName(score: number): string {
  const level = getScoreLevel(score);
  switch (level) {
    case 'excellent': return 'score-excellent';
    case 'good': return 'score-good';
    case 'average': return 'score-average';
    case 'poor': return 'score-poor';
    case 'critical': return 'score-critical';
  }
}