export type BookSubject =
  | 'fiction'
  | 'fantasy'
  | 'science'
  | 'history'
  | 'romance';

export interface SubjectBook {
  key: string;
  title: string;
  authors?: { name: string }[];
  first_publish_year?: number;
  cover_id?: number;
}

export interface OpenLibrarySubjectResponse {
  works: SubjectBook[];
}

export interface OpenLibrarySearchDoc {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export interface OpenLibrarySearchResponse {
  docs: OpenLibrarySearchDoc[];
}

export interface OpenLibraryWorkDetails {
  title: string;
  description?: string | { value: string };
  subjects?: string[];
  covers?: number[];
}

export interface BookSummary {
  workId: string;
  title: string;
  authors: string[];
  firstPublishYear?: number;
  coverId?: number;
}

export const bookSubjects: { value: BookSubject; label: string }[] = [
  { value: 'fiction', label: 'Fiction' },
  { value: 'fantasy', label: 'Fantasy' },
  { value: 'science', label: 'Science' },
  { value: 'history', label: 'History' },
  { value: 'romance', label: 'Romance' },
];
