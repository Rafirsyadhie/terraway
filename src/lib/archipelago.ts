/**
 * Projection for the archipelago outline in public/maps/archipelago.svg.
 * Constants must match scripts/build-archipelago-map.mjs (equirectangular, 20 units per degree).
 */
import type { LatLng } from './geo';

const LON0 = 94.2;
const LAT0 = 7.2;
const K = 20;

export const MAP_WIDTH = 948;
export const MAP_HEIGHT = 376;
export const MAP_SRC = '/maps/archipelago.svg';

export interface ViewBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface MapPin {
  key: string;
  name: string;
  coords: LatLng;
  href?: string;
  /** larger mark, and its label shows when labels="emphasis" */
  emphasis?: boolean;
  /** extra attributes (filter tokens) copied onto the pin */
  attrs?: Record<string, string | undefined>;
}

export const FULL_VIEW: ViewBox = { x: 0, y: 0, w: MAP_WIDTH, h: MAP_HEIGHT };

export function project([lat, lng]: LatLng): { x: number; y: number } {
  return { x: (lng - LON0) * K, y: (LAT0 - lat) * K };
}

/** Position of a point inside a view box, as percentages for absolutely positioned HTML markers. */
export function percent(coords: LatLng, view: ViewBox = FULL_VIEW): { left: string; top: string } {
  const { x, y } = project(coords);
  return { left: `${(((x - view.x) / view.w) * 100).toFixed(3)}%`, top: `${(((y - view.y) / view.h) * 100).toFixed(3)}%` };
}

/**
 * A view box around some points, padded and widened to a minimum size and aspect ratio,
 * kept inside the map. Used for regional close-ups (article location maps).
 */
export function viewAround(points: LatLng[], { pad = 60, minWidth = 300, aspect = 16 / 9 } = {}): ViewBox {
  const xy = points.map(project);
  let x0 = Math.min(...xy.map((p) => p.x)) - pad;
  let x1 = Math.max(...xy.map((p) => p.x)) + pad;
  let y0 = Math.min(...xy.map((p) => p.y)) - pad;
  let y1 = Math.max(...xy.map((p) => p.y)) + pad;
  let w = Math.max(x1 - x0, minWidth, (y1 - y0) * aspect);
  let h = w / aspect;
  if (h > MAP_HEIGHT) {
    h = MAP_HEIGHT;
    w = Math.min(MAP_WIDTH, h * aspect);
  }
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  x0 = Math.min(Math.max(cx - w / 2, 0), MAP_WIDTH - w);
  y0 = Math.min(Math.max(cy - h / 2, 0), MAP_HEIGHT - h);
  return { x: +x0.toFixed(1), y: +y0.toFixed(1), w: +w.toFixed(1), h: +h.toFixed(1) };
}

/** SVG path through points in order, in map units. */
export function routePath(points: LatLng[]): string {
  return points
    .map((c, i) => {
      const { x, y } = project(c);
      return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join('');
}

/** Region labels, placed in open water beside each region so they never sit on top of a pin. */
export const regionLabels: { name: string; coords: LatLng }[] = [
  { name: 'Sumatra', coords: [-2.6, 97.6] },
  { name: 'Java', coords: [-8.9, 108.6] },
  { name: 'Kalimantan', coords: [1.6, 111.2] },
  { name: 'Sulawesi', coords: [1.9, 121.9] },
  { name: 'Nusa Tenggara', coords: [-10.9, 117.2] },
  { name: 'Maluku', coords: [-6.4, 128.6] },
  { name: 'Papua', coords: [-6.5, 137.6] },
];
