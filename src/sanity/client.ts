import { createClient } from "@sanity/client";
import type { SanityClient } from "@sanity/client";

export const client: SanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "7yqm498s", // Using valid string format
  dataset: "production",
  apiVersion: "2024-03-24",
  useCdn: false, // Set to true for production to use CDN
});
