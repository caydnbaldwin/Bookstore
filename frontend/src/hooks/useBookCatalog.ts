import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchBooks } from "../api/BooksAPI";
import type { Book } from "../types/Book";

const SORT_FIELDS: Array<keyof Book> = ["title", "author", "price", "bookID"];

function parseSortBy(value: string | null): keyof Book {
  return value && SORT_FIELDS.includes(value as keyof Book)
    ? (value as keyof Book)
    : "bookID";
}

function parseSortDir(value: string | null): "asc" | "desc" {
  return value === "desc" ? "desc" : "asc";
}

function parsePositiveInt(value: string | null, fallback: number): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export function useBookCatalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() =>
    searchParams.getAll("category")
  );
  const [sortBy, setSortBy] = useState<keyof Book>(() =>
    parseSortBy(searchParams.get("sortBy"))
  );
  const [sortDir, setSortDir] = useState<"asc" | "desc">(() =>
    parseSortDir(searchParams.get("sortDir"))
  );
  const [pageSize, setPageSize] = useState<number>(() =>
    parsePositiveInt(searchParams.get("pageSize"), 5)
  );
  const [pageNum, setPageNum] = useState<number>(() =>
    parsePositiveInt(searchParams.get("pageNum"), 1)
  );
  const [books, setBooks] = useState<Book[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();

    params.set("sortBy", sortBy);
    params.set("sortDir", sortDir);
    params.set("pageSize", String(pageSize));
    params.set("pageNum", String(pageNum));
    selectedCategories.forEach((category) => params.append("category", category));

    if (searchParams.toString() !== params.toString()) {
      setSearchParams(params, { replace: true });
    }
  }, [
    pageNum,
    pageSize,
    selectedCategories,
    searchParams,
    setSearchParams,
    sortBy,
    sortDir,
  ]);

  useEffect(() => {
    let ignoreResult = false;

    const loadBooks = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchBooks({
          pageNum,
          pageSize,
          sortBy,
          sortDir,
          selectedCategories,
        });

        if (ignoreResult) {
          return;
        }

        const nextTotalPages = Math.ceil(data.totalNumBooks / pageSize);

        setBooks(data.books);
        setTotalPages(nextTotalPages);
        setPageNum((currentPageNum) => {
          const safeTotalPages = Math.max(nextTotalPages, 1);
          return Math.min(Math.max(currentPageNum, 1), safeTotalPages);
        });
      } catch (caughtError) {
        if (ignoreResult) {
          return;
        }

        setBooks([]);
        setTotalPages(0);
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Failed to load books"
        );
      } finally {
        if (!ignoreResult) {
          setLoading(false);
        }
      }
    };

    loadBooks();

    return () => {
      ignoreResult = true;
    };
  }, [pageNum, pageSize, selectedCategories, sortBy, sortDir]);

  const handleSelectedCategoriesChange = (categories: string[]) => {
    setSelectedCategories(categories);
    setPageNum(1);
  };

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPageNum(1);
  };

  const toggleSortDir = () => {
    setSortDir((currentSortDir) => (currentSortDir === "asc" ? "desc" : "asc"));
  };

  return {
    books,
    error,
    loading,
    pageNum,
    pageSize,
    selectedCategories,
    setPageNum,
    setPageSize: handlePageSizeChange,
    setSelectedCategories: handleSelectedCategoriesChange,
    setSortBy,
    sortBy,
    sortDir,
    toggleSortDir,
    totalPages,
  };
}