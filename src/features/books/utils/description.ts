export function parseDescription(
  description: string | { value: string } | null | undefined,
): string {
  if (typeof description === 'string') {
    return description.trim();
  }

  return description?.value.trim() ?? '';
}
