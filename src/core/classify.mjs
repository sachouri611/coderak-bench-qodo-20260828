export async function isAnalyzable(filePath) {
  const dot = filePath.lastIndexOf('.');
  if (dot === -1) return false;
  const ext = filePath.slice(dot).toLowerCase();
  const { ANALYZABLE_EXTENSIONS } = await import('../providers/extensions.mjs');
  return ANALYZABLE_EXTENSIONS.includes(ext);
}
