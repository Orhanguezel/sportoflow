import type { AdImpression } from './schema';

export async function repoListAds() {
  return { data: [] };
}

export async function repoTrackAdImpression(impression: AdImpression) {
  return { tracked: true, productSku: impression.productSku };
}
