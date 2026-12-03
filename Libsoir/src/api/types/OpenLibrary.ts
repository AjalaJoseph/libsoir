
export interface OpenLibraryBook {
  key: string;
  title: string;
  author_name?: string[];
  author_key?: string[];
  cover_i?: number;
  first_publish_year?: number;
  edition_count?: number;
  subject?: string[];
  language?: string[];
}

export interface OpenLibrarySearchResponse {
  numFound?: number;
  num_found?: number;
  docs: OpenLibraryBook[];
}
