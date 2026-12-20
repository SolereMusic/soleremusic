const rawBase =
  import.meta.env.PUBLIC_R2_BASE_URL ?? 'https://media.soleremusic.com';
const R2_BASE = rawBase.replace(/\/+$/, '');

export function mediaUrl(path?: string | null): string {
  if (!path) return '';
  const trimmed = path.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `${R2_BASE}/${trimmed.replace(/^\/+/, '')}`;
}