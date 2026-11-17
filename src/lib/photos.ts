import library from '../data/photos.json';

export type PhotoKey = keyof typeof library;

export interface PhotoRecord {
  id: string;
  width: number;
  height: number;
  caption: string;
  credit: { name: string; url: string };
}

const photos = library as Record<PhotoKey, PhotoRecord>;

export function getPhoto(key: PhotoKey): PhotoRecord {
  const photo = photos[key];
  if (!photo) throw new Error(`Unknown photo key: ${String(key)}`);
  return photo;
}

export function allPhotos(): [PhotoKey, PhotoRecord][] {
  return Object.entries(photos) as [PhotoKey, PhotoRecord][];
}

const BASE = 'https://images.unsplash.com/photo-';
const STEPS = [360, 540, 720, 960, 1280, 1600, 1920, 2560];

export interface PhotoUrlOptions {
  width: number;
  /** width / height; omit to keep the original proportions */
  ratio?: number;
  quality?: number;
  /** focal point 0..1 used when the crop removes part of the frame */
  focus?: [number, number];
}

/** imgix URL on Unsplash's CDN. auto=format serves AVIF or WebP to browsers that accept them. */
export function photoUrl(photo: PhotoRecord, { width, ratio, quality = 70, focus }: PhotoUrlOptions): string {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(width), q: String(quality) });
  if (ratio) params.set('h', String(Math.round(width / ratio)));
  if (focus) {
    params.set('crop', 'focalpoint');
    params.set('fp-x', String(focus[0]));
    params.set('fp-y', String(focus[1]));
  }
  return `${BASE}${photo.id}?${params}`;
}

export function photoSrcset(photo: PhotoRecord, opts: Omit<PhotoUrlOptions, 'width'> & { maxWidth?: number }): string {
  const limit = Math.min(photo.width, opts.maxWidth ?? 2560);
  const widths = STEPS.filter((w) => w <= limit);
  if (widths.length === 0) widths.push(Math.min(photo.width, 360));
  return widths.map((w) => `${photoUrl(photo, { ...opts, width: w })} ${w}w`).join(', ');
}
