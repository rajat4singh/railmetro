export interface MetroMapAsset {
  /** Public path to the map image. */
  src: string;
  /** Intrinsic pixel width of the source image. */
  width: number;
  /** Intrinsic pixel height of the source image. */
  height: number;
}

/**
 * Single source of truth for metro route map assets.
 *
 * The intrinsic dimensions are required so the browser can reserve the correct
 * box before the image downloads. Without them, `width: 100%; height: auto`
 * images collapse to zero height and then expand by their full rendered height
 * when the bytes arrive, which is a large Cumulative Layout Shift.
 *
 * Keep these in sync with the files in `public/metro-maps`.
 */
const METRO_MAP_ASSETS: Record<string, MetroMapAsset> = {
  agra: { src: '/metro-maps/agra-metro-route-map.jpg', width: 1500, height: 900 },
  ahmedabad: { src: '/metro-maps/ahmedabad-metro-route-map.jpg', width: 1500, height: 900 },
  bangalore: { src: '/metro-maps/bangalore-metro-route-map.jpg', width: 8334, height: 8334 },
  bhopal: { src: '/metro-maps/bhopal-metro-route-map.svg', width: 1200, height: 800 },
  chennai: { src: '/metro-maps/chennai-metro-route-map.jpg', width: 5775, height: 3465 },
  delhi: { src: '/metro-maps/delhi-metro-route-map.jpg', width: 5928, height: 4548 },
  hyderabad: { src: '/metro-maps/hyderabad-metro-route-map.jpg', width: 10800, height: 10800 },
  indore: { src: '/metro-maps/indore-metro-route-map.jpg', width: 3328, height: 2296 },
  jaipur: { src: '/metro-maps/jaipur-metro-route-map.jpg', width: 1500, height: 900 },
  kanpur: { src: '/metro-maps/kanpur-metro-route-map.jpg', width: 2000, height: 1200 },
  kochi: { src: '/metro-maps/kochi-metro-route-map.png', width: 5000, height: 5000 },
  kolkata: { src: '/metro-maps/kolkata-metro-route-map.jpg', width: 1500, height: 900 },
  lucknow: { src: '/metro-maps/lucknow-metro-route-map.jpg', width: 1875, height: 1125 },
  mumbai: { src: '/metro-maps/mumbai-metro-route-map.jpg', width: 5000, height: 2880 },
  nagpur: { src: '/metro-maps/nagpur-metro-route-map.jpg', width: 2000, height: 1200 },
  noida: { src: '/metro-maps/noida-metro-route-map.png', width: 800, height: 480 },
  patna: { src: '/metro-maps/patna-metro-route-map.jpg', width: 1082, height: 764 },
  pune: { src: '/metro-maps/pune-metro-route-map.jpg', width: 3750, height: 2250 },
  surat: { src: '/metro-maps/surat-metro-route-map.jpg', width: 14044, height: 9935 },
};

/** Fallback used when a metro id is unknown. */
const DEFAULT_MAP_ASSET: MetroMapAsset = {
  src: '/metro-maps/delhi-metro-route-map.jpg',
  width: 5928,
  height: 4548,
};

export function getMetroMapAsset(metroId?: string | null): MetroMapAsset {
  if (!metroId) return DEFAULT_MAP_ASSET;
  return METRO_MAP_ASSETS[metroId.toLowerCase()] ?? DEFAULT_MAP_ASSET;
}

/** Convenience helper for the map public path only. */
export function getMetroMapPath(metroId?: string | null): string {
  return getMetroMapAsset(metroId).src;
}
