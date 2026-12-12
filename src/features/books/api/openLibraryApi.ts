import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type {
  BookSubject,
  BookSummary,
  OpenLibrarySearchDoc,
  OpenLibrarySearchResponse,
  OpenLibrarySubjectResponse,
  OpenLibraryWorkDetails,
} from '../types';

function getWorkId(key: string): string | null {
  return key.split('/').filter(Boolean).pop() ?? null;
}

function toBookSummary(
  work: OpenLibrarySubjectResponse['works'][number],
): BookSummary | null {
  const workId = getWorkId(work.key);
  if (!workId) {
    return null;
  }

  return {
    workId,
    title: work.title,
    authors: work.authors?.map((author) => author.name) ?? [],
    firstPublishYear: work.first_publish_year,
    coverId: work.cover_id,
  };
}

function toSearchSummary(work: OpenLibrarySearchDoc): BookSummary | null {
  const workId = getWorkId(work.key);
  if (!workId) {
    return null;
  }

  return {
    workId,
    title: work.title,
    authors: work.author_name ?? [],
    firstPublishYear: work.first_publish_year,
    coverId: work.cover_i,
  };
}

export const openLibraryApi = createApi({
  reducerPath: 'openLibraryApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://openlibrary.org' }),
  endpoints: (builder) => ({
    getBooksBySubject: builder.query<BookSummary[], BookSubject>({
      query: (subject) => `/subjects/${subject}.json?limit=20`,
      transformResponse: (response: OpenLibrarySubjectResponse) =>
        response.works
          .map(toBookSummary)
          .filter((book): book is BookSummary => book !== null),
    }),
    searchBooks: builder.query<BookSummary[], string>({
      query: (searchTerm) => ({
        url: '/search.json',
        params: { q: searchTerm, limit: 20 },
      }),
      transformResponse: (response: OpenLibrarySearchResponse) =>
        response.docs
          .map(toSearchSummary)
          .filter((book): book is BookSummary => book !== null),
    }),
    getWorkDetails: builder.query<OpenLibraryWorkDetails, string>({
      query: (workId) => `/works/${encodeURIComponent(workId)}.json`,
    }),
  }),
});

export const {
  useGetBooksBySubjectQuery,
  useSearchBooksQuery,
  useGetWorkDetailsQuery,
} = openLibraryApi;
