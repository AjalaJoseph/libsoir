import axios from "axios";
import { OpenLibrarySearchResponse } from "../types/OpenLibrary";
import { RecommendedBook } from "../../componets/home/RecommendedBookCard";
const openLibraryClient = axios.create({
  baseURL: "https://openlibrary.org",
  timeout: 15000,
  headers: {
    Accept: "application/json",
  },
});


export async function searchOpenLibraryBooks(query: string, page: number = 1,  limit: number = 20): Promise<OpenLibrarySearchResponse> {

  const response = await openLibraryClient.get<OpenLibrarySearchResponse>(
    "/search.json",
    {
      params: {
        q: query,
        fields:
          "key,title,author_name,author_key,cover_i,first_publish_year,edition_count,subject,language",
        page: page,
        limit: limit,
      },
    }
  );

  return response.data;
}



export function getOpenLibraryCoverUrl(coverId: number, size: "S" | "M" | "L" = "M"): string {
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}


export interface HomeBook {
  key: string;
  title: string;
  author: string;
  coverId?: number;
  genre: string;
  rating?: number;
  format?: string;
}

interface OpenLibraryBook {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
  subject?: string[];
  ratings_average?: number;
  format?: string[];
}

interface OpenLibraryResponse {docs: OpenLibraryBook[];}

interface TrendingResponse {works: OpenLibraryBook[];}

function mapBook(book: OpenLibraryBook): HomeBook {
  return {
    key: book.key,
    title: book.title,
    author: book.author_name?.[0] ?? "Unknown author",
    coverId: book.cover_i,
    genre: book.subject?.[0] ?? "General",
    rating: book.ratings_average,
    format: book.format?.[0],
  };
}


export async function getRecommendedBooks(): Promise<HomeBook[]> {
  const response = await openLibraryClient.get<OpenLibraryResponse>("/search.json",
    {
      params: {
        q: "subject:fiction",
        sort: "rating",
        limit: 10,
        fields: "key,title,author_name,cover_i,subject,ratings_average",
      },
    }
  );

  return response.data.docs.map(mapBook);
}

export const mapRecommendedBooks = ( books: HomeBook[]): RecommendedBook[] => {
  return books.map((book)=> {
    return {
      id: book.key,
      cover: {uri: getOpenLibraryCoverUrl(book.coverId!, "M"), },
      rating: book.rating!,
      genre: book.genre,
      title: book.title,
      author: book.author,
    };
  });
};
export async function getBookDetails(key: string) {
const response = await openLibraryClient.get(key + ".json");
  return response.data;
}
export async function getPopularBooksThisWeek(): Promise<HomeBook[]> {
  const response = await openLibraryClient.get<TrendingResponse>("/trending/weekly.json",
    {
      params: {
        limit: 5,
      },
    }
  );

  return response.data.works?.map(mapBook) ?? [];
}

