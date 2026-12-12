export function buildCoverUrl(
  coverId: number | null | undefined,
): string | null {
  if (coverId === null || coverId === undefined || !Number.isFinite(coverId)) {
    return null;
  }

  return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
}
