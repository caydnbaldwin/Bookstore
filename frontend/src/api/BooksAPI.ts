import type { Book } from "../types/Book";

const API_BASE_URL =
  "https://bookstore-baldwin-backend-d8e5g2b9dkd9ajaz.eastus-01.azurewebsites.net/";

export type BooksResponse = {
  books: Book[];
  totalNumBooks: number;
};

type FetchBooksParams = {
  pageNum: number;
  pageSize: number;
  sortBy: keyof Book;
  sortDir: "asc" | "desc";
  selectedCategories: string[];
};

export async function fetchBooks({
  pageNum,
  pageSize,
  sortBy,
  sortDir,
  selectedCategories,
}: FetchBooksParams): Promise<BooksResponse> {
  const query = new URLSearchParams({
    pageNum: String(pageNum),
    pageSize: String(pageSize),
    sortBy,
    sortDir,
  });

  selectedCategories.forEach((category) => {
    query.append("bookCategory", category);
  });

  const response = await fetch(`${API_BASE_URL}/Book/AllBooks?${query.toString()}`);

  if (!response.ok) {
    throw new Error(`Failed to load books (${response.status})`);
  }

  return (await response.json()) as BooksResponse;
}

export async function fetchBookCategories(): Promise<string[]> {
  const response = await fetch(`${API_BASE_URL}/Book/GetBookCategories`);

  if (!response.ok) {
    throw new Error(`Failed to load book categories (${response.status})`);
  }

  return (await response.json()) as string[];
}

async function sendBookRequest<T>(
  path: string,
  method: "POST" | "PUT" | "DELETE",
  body?: unknown
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export function addBook(book: Book): Promise<Book> {
  return sendBookRequest<Book>("/Book/AddBook", "POST", book);
}

export function updateBook(bookId: number, book: Book): Promise<Book> {
  return sendBookRequest<Book>(`/Book/UpdateBook/${bookId}`, "PUT", book);
}

export function deleteBook(bookId: number): Promise<void> {
  return sendBookRequest<void>(`/Book/DeleteBook/${bookId}`, "DELETE");
}