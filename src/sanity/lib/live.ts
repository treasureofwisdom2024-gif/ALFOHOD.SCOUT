import { createClient } from 'next-sanity'
import { client } from './client'
// Simplified live data fetching setup
export const sanityFetch = async ({ query, params = {} }: { query: string, params?: any }) => {
  return client.fetch(query, params);
};
export const SanityLive = () => null; // Placeholder to prevent frontend crashes
