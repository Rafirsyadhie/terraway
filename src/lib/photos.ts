import library from '../data/photos.json';

export type PhotoKey = keyof typeof library;

/** imgix colour adjustments, -100..100. Applied on Unsplash's CDN, so every crop and size of a photo matches. */
export interface PhotoTone {
  sat?: number;
  con?: number;
  exp?: number;
}

export interface PhotoRecord {
  id: string;
  width: number;
  height: number;
  caption: string;
  credit: { name: string; url: string };
  /** muted dominant colour, painted behind the image so a frame is never empty while it loads */
  color?: string;
  tone?: PhotoTone;
  /** default focal point (0..1) for crops that do not set their own */
  focus?: [number, number];
}

const photos = library as Record<PhotoKey, PhotoRecord>;

/*
 * Grade. The library mixes muted, hazy frames with vivid, high-saturation ones, so the site reads as two moods.
 * Every photo is pulled a little towards the muted, warm end of the palette; the loudest ones get a stronger pull.
 * Photos that are already soft (the hero, dusk and mist frames) are left untouched.
 */
const DEFAULT_TONE: PhotoTone = { sat: -8 };
const tones: Partial<Record<PhotoKey, PhotoTone>> = {
  'sumba-wairinding': {},
  'komodo-dusk': {},
  'toba-mist': {},
  'bromo-mist': {},
  'rinjani-shadow': {},
  'phinisi-sunset': {},
  'craft-phinisi': {},
  'banda-gunung-api': { sat: -34, con: -6 },
  'banda-gunung-api-tall': { sat: -34, con: -6 },
  'rinjani-camp': { sat: -18 },
  'toba-aerial': { sat: -32, con: -6 },
  'komodo-padar-green': { sat: -30, con: -10 },
  'raja-aerial': { sat: -28, con: -4 },
  'sumba-village': { sat: -26 },
  'toba-hills': { sat: -22 },
  'toba-holbung': { sat: -20 },
  'waka-anemone': { sat: -22 },
  'raja-shore': { sat: -18 },
  'sumba-lagoon': { sat: -18 },
  'ijen-crater': { sat: -18 },
  'raja-lagoon': { sat: -16 },
  'raja-piaynemo': { sat: -14 },
  'raja-karst-tall': { sat: -14 },
  'komodo-sandbar': { sat: -16 },
  'tp-rope': { sat: -16 },
};

/** Default focal points, for frames whose subject sits away from the centre. */
const focuses: Partial<Record<PhotoKey, [number, number]>> = {
  'phinisi-sunset': [0.42, 0.5],
  'flores-waerebo-cloud': [0.5, 0.78],
  'rinjani-trail': [0.1, 0.55],
  'toraja-buffalo': [0.55, 0.5],
};

/**
 * Near-identical frames (same viewpoint, same light). Showing one counts as showing the other,
 * so a page never carries both.
 */
const twins: [PhotoKey, PhotoKey][] = [
  ['raja-piaynemo', 'raja-karst-tall'],
  ['banda-gunung-api', 'banda-gunung-api-tall'],
];

function withDefaults(key: PhotoKey): PhotoRecord {
  const photo = photos[key];
  if (!photo) throw new Error(`Unknown photo key: ${String(key)}`);
  return { ...photo, tone: tones[key] ?? DEFAULT_TONE, focus: focuses[key] };
}

export function getPhoto(key: PhotoKey): PhotoRecord {
  return withDefaults(key);
}

export function allPhotos(): [PhotoKey, PhotoRecord][] {
  return (Object.keys(photos) as PhotoKey[]).map((key) => [key, withDefaults(key)]);
}

export const isPhotoKey = (key: string): key is PhotoKey => key in photos;

const BASE = 'https://images.unsplash.com/photo-';
const STEPS = [360, 540, 720, 960, 1280, 1600, 1920, 2560];

export interface PhotoUrlOptions {
  width: number;
  /** width / height; omit to keep the original proportions */
  ratio?: number;
  quality?: number;
  /** focal point 0..1 used when the crop removes part of the frame */
  focus?: [number, number];
  /** focal-point zoom (imgix fp-z): crop tighter around the focal point. 1 = no zoom. */
  zoom?: number;
}

/** imgix URL on Unsplash's CDN. auto=format serves AVIF or WebP to browsers that accept them. */
export function photoUrl(photo: PhotoRecord, { width, ratio, quality = 70, focus, zoom }: PhotoUrlOptions): string {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(width), q: String(quality) });
  const h = ratio ? Math.round(width / ratio) : zoom && zoom > 1 ? Math.round((width * photo.height) / photo.width) : 0;
  if (h) params.set('h', String(h));
  const fp = focus ?? photo.focus ?? (zoom && zoom > 1 ? [0.5, 0.5] : undefined);
  if (fp && h) {
    params.set('crop', 'focalpoint');
    params.set('fp-x', String(fp[0]));
    params.set('fp-y', String(fp[1]));
    if (zoom && zoom > 1) params.set('fp-z', String(zoom));
  }
  const tone = photo.tone ?? {};
  for (const k of ['sat', 'con', 'exp'] as const) if (tone[k]) params.set(k, String(tone[k]));
  return `${BASE}${photo.id}?${params}`;
}

export function photoSrcset(photo: PhotoRecord, opts: Omit<PhotoUrlOptions, 'width'> & { maxWidth?: number }): string {
  // A zoomed crop uses less of the original frame, so it runs out of real pixels sooner.
  const limit = Math.min(photo.width / Math.max(1, opts.zoom ?? 1), opts.maxWidth ?? 2560);
  const widths = STEPS.filter((w) => w <= limit);
  if (widths.length === 0) widths.push(Math.min(photo.width, 360));
  return widths.map((w) => `${photoUrl(photo, { ...opts, width: w })} ${w}w`).join(', ');
}

/**
 * Hands out photographs for one page so that no frame (or its near twin) appears twice.
 * take() returns the first candidate not yet shown; if every candidate is taken it returns undefined,
 * and the caller decides what to do instead of silently repeating a photo.
 */
export function photoPicker(...alreadyShown: PhotoKey[]) {
  const used = new Set<PhotoKey>();
  const mark = (key: PhotoKey) => {
    used.add(key);
    for (const [a, b] of twins) {
      if (a === key) used.add(b);
      if (b === key) used.add(a);
    }
  };
  alreadyShown.forEach(mark);
  return {
    mark,
    has: (key: PhotoKey) => used.has(key),
    take(...candidates: PhotoKey[]): PhotoKey | undefined {
      const key = candidates.find((c) => !used.has(c));
      if (key) mark(key);
      return key;
    },
    /** every candidate not yet shown, marking them all as shown */
    takeAll(candidates: PhotoKey[]): PhotoKey[] {
      const out: PhotoKey[] = [];
      for (const c of candidates) if (!used.has(c)) (mark(c), out.push(c));
      return out;
    },
  };
}
