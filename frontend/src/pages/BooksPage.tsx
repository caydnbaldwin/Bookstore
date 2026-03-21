import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookList from '../components/BookList';
import Header from '../components/Header';
import SortBooks from '../components/SortBooks';
import type { Book } from '../types/Book';
import PaginateBooks from '../components/PaginateBooks';
import CategoryFilter from '../components/CategoryFilter';
import CartSummary from '../components/CartSummary';
import MiniCartDrawer from '../components/MiniCartDrawer';

// Restrict sorting to supported backend fields.
const SORT_FIELDS: Array<keyof Book> = ['title', 'author', 'price', 'bookID'];

function parseSortBy(value: string | null): keyof Book {
  return value && SORT_FIELDS.includes(value as keyof Book)
    ? (value as keyof Book)
    : 'bookID';
}

function parseSortDir(value: string | null): 'asc' | 'desc' {
  return value === 'desc' ? 'desc' : 'asc';
}

function parsePositiveInt(value: string | null, fallback: number): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function BooksPage() {
  // Initialize page state from URL params for shareable/searchable views.
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() =>
    searchParams.getAll('category')
  );
  const [sortBy, setSortBy] = useState<keyof Book>(() =>
    parseSortBy(searchParams.get('sortBy'))
  );
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>(() =>
    parseSortDir(searchParams.get('sortDir'))
  );
  const [pageSize, setPageSize] = useState<number>(() =>
    parsePositiveInt(searchParams.get('pageSize'), 5)
  );
  const [pageNum, setPageNum] = useState<number>(() =>
    parsePositiveInt(searchParams.get('pageNum'), 1)
  );
  const [totalPages, setTotalPages] = useState<number>(0);
  const [isMiniCartOpen, setIsMiniCartOpen] = useState(false);

  // Keep the current page within the valid range after data updates.
  const handleTotalPagesChange = (total: number) => {
    setTotalPages(total);
    setPageNum((currentPageNum) => {
      if (total === 0) {
        return 1;
      }

      return currentPageNum > total ? total : currentPageNum;
    });
  };

  // Sync local sorting/filtering/paging state back to the URL.
  useEffect(() => {
    const params = new URLSearchParams();

    params.set('sortBy', sortBy);
    params.set('sortDir', sortDir);
    params.set('pageSize', String(pageSize));
    params.set('pageNum', String(pageNum));
    selectedCategories.forEach((category) => params.append('category', category));

    if (searchParams.toString() !== params.toString()) {
      setSearchParams(params, { replace: true });
    }
  }, [
    selectedCategories,
    sortBy,
    sortDir,
    pageSize,
    pageNum,
    searchParams,
    setSearchParams,
  ]);

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-12">
          <CartSummary onOpenMiniCart={() => setIsMiniCartOpen(true)} />
          <MiniCartDrawer
            isOpen={isMiniCartOpen}
            onClose={() => setIsMiniCartOpen(false)}
          />
          <Header />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-3">
          {/* Render sidebar category filters and reset paging on changes. */}
          <CategoryFilter
            selectedCategories={selectedCategories}
            setSelectedCategories={(categories) => {
              setSelectedCategories(categories);
              setPageNum(1);
            }}
          />
        </div>
        <div className="col-12 col-lg-9">
          {/* Render sort controls for the current result set. */}
          <SortBooks
            sortBy={sortBy}
            sortDir={sortDir}
            onSortByChange={(value) => {
              setSortBy(value);
            }}
            onSortDirToggle={() => {
              setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
            }}
          />
          <BookList
            sortBy={sortBy}
            sortDir={sortDir}
            pageNum={pageNum}
            pageSize={pageSize}
            onTotalpagesChange={handleTotalPagesChange}
            selectedCategories={selectedCategories}
          />
          <PaginateBooks
            pageNum={pageNum}
            totalPages={totalPages}
            pageSize={pageSize}
            onPageChange={(value) => {
              const safeTotalPages = Math.max(totalPages, 1);
              const nextPage = Math.max(1, value);
              setPageNum(Math.min(safeTotalPages, nextPage));
            }}
            onPageSizeChange={(value) => {
              setPageSize(value);
              setPageNum(1);
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default BooksPage;
