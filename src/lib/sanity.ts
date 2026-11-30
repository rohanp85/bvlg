
import "server-only";
import { createClient } from "@sanity/client";

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET;
const apiVersion = process.env.SANITY_API_VERSION;

if (!projectId || !dataset || !apiVersion) {
  throw new Error(
    "Missing Sanity environment variables. Check SANITY_PROJECT_ID, SANITY_DATASET and SANITY_API_VERSION in .env.local."
  );
}

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});
