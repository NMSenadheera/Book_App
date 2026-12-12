function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function getAuthErrorMessage(error: unknown): string {
  if (typeof error === 'string') {
    return error;
  }

  if (!isRecord(error)) {
    return 'Something went wrong. Please try again.';
  }

  if (typeof error.message === 'string') {
    return error.message;
  }

  if (typeof error.error === 'string') {
    return error.error;
  }

  if (isRecord(error.data) && typeof error.data.message === 'string') {
    return error.data.message;
  }

  return 'Something went wrong. Please try again.';
}
