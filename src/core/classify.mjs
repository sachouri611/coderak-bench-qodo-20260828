import { ANALYZABLE_EXTENSIONS } from './extensions.mjs';

export async function isAnalyzable(filePath) {
  const dot = filePath.lastIndexOf('.');
  if (dot === -1) return false;
  const ext = filePath.slice(dot).toLowerCase();
  return ANALYZABLE_EXTENSIONS.includes(ext);
}
