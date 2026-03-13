import { createBucketClient } from '@cosmicjs/sdk';
import type { EVCompany, EVModel, Insight } from '@/types';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
});

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

// EV Companies
export async function getEVCompanies(): Promise<EVCompany[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'ev-companies' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at'])
      .depth(1);

    return (response.objects || []) as EVCompany[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch EV companies');
  }
}

export async function getEVCompany(slug: string): Promise<EVCompany | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'ev-companies', slug })
      .props(['id', 'title', 'slug', 'metadata', 'content', 'created_at', 'modified_at'])
      .depth(1);

    return response.object as EVCompany;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch EV company');
  }
}

// EV Models
export async function getEVModels(): Promise<EVModel[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'ev-models' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at'])
      .depth(1);

    return (response.objects || []) as EVModel[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch EV models');
  }
}

export async function getEVModel(slug: string): Promise<EVModel | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'ev-models', slug })
      .props(['id', 'title', 'slug', 'metadata', 'content', 'created_at', 'modified_at'])
      .depth(1);

    return response.object as EVModel;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch EV model');
  }
}

export async function getEVModelsByCompany(companyId: string): Promise<EVModel[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'ev-models', 'metadata.company': companyId })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at'])
      .depth(1);

    return (response.objects || []) as EVModel[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch EV models for company');
  }
}

// Insights
export async function getInsights(): Promise<Insight[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'insights' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at'])
      .depth(1);

    const insights = (response.objects || []) as Insight[];
    return insights.sort((a, b) => {
      const dateA = new Date(a.created_at).getTime();
      const dateB = new Date(b.created_at).getTime();
      return dateB - dateA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch insights');
  }
}

export async function getInsight(slug: string): Promise<Insight | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'insights', slug })
      .props(['id', 'title', 'slug', 'metadata', 'content', 'created_at', 'modified_at'])
      .depth(1);

    return response.object as Insight;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch insight');
  }
}