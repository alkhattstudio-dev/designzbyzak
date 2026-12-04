import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

// Your Sanity project (from the Studio). Project ID and dataset are public —
// safe to live in the code.
export const projectId = "tn7tq3f0";
export const dataset = "production";
const apiVersion = "2024-10-01";

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // always fetch fresh so edits show quickly
});

const builder = imageUrlBuilder(sanityClient);

// Turn a Sanity image reference into a URL. Returns "" if there's no image,
// so our ImageSlot shows its dashed placeholder instead.
export function imageUrl(source: SanityImageSource | undefined | null, width = 1600): string {
  if (!source) return "";
  try {
    return builder.image(source).width(width).quality(80).auto("format").url();
  } catch {
    return "";
  }
}
