import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export const isSanityConfigured = Boolean(projectId && dataset);

export function getSanityClient() {
  if (!projectId) {
    throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID.");
  }

  return createClient({
    projectId,
    dataset,
    apiVersion: "2026-05-09",
    useCdn: true,
  });
}
