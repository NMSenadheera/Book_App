import { Directory, File, Paths } from 'expo-file-system';

const PHOTO_DIRECTORY_NAME = 'readlist-favourite-photos';
const VALID_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'heic']);

export async function copyPhotoToDocuments(
  sourceUri: string,
  workId: string,
): Promise<string> {
  const directory = new Directory(Paths.document, PHOTO_DIRECTORY_NAME);
  if (!directory.exists) {
    directory.create({ intermediates: true });
  }

  const source = new File(sourceUri);
  const rawExtension = source.extension.replace('.', '').toLowerCase();
  const extension = VALID_EXTENSIONS.has(rawExtension) ? rawExtension : 'jpg';
  const safeWorkId = workId.replace(/[^a-zA-Z0-9_-]/g, '_');
  const uniqueId = `${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
  const destination = new File(
    directory,
    `${safeWorkId}-${uniqueId}.${extension}`,
  );

  await source.copy(destination);
  return destination.uri;
}

export async function deleteStoredPhoto(photoUri: string): Promise<void> {
  const directory = new Directory(Paths.document, PHOTO_DIRECTORY_NAME);
  const allowedPrefix = `${directory.uri.replace(/\/$/, '')}/`;

  if (!photoUri.startsWith(allowedPrefix)) {
    throw new Error('Refusing to delete a photo outside ReadList storage.');
  }

  const file = new File(photoUri);
  if (file.exists) {
    file.delete();
  }
}
