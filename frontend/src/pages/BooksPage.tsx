import { useState } from 'react';
import BookList from '../components/BookList';
import Header from '../components/Header';
import SortBooks from '../components/SortBooks';
import PaginateBooks from '../components/PaginateBooks';
import CategoryFilter from '../components/CategoryFilter';
import CartSummary from '../components/CartSummary';
import MiniCartDrawer from '../components/MiniCartDrawer';
import { useBookCatalog } from '../hooks/useBookCatalog';

function BooksPage() {
  const {
    books,
    error,
    loading,
    pageNum,
    pageSize,
    selectedCategories,
    setPageNum,
    setPageSize,
    setSelectedCategories,
    setSortBy,
    sortBy,
    sortDir,
    toggleSortDir,
    totalPages,
  } = useBookCatalog();
  const [isMiniCartOpen, setIsMiniCartOpen] = useState(false);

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
          <CategoryFilter
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />
        </div>
        <div className="col-12 col-lg-9">
          <SortBooks
            sortBy={sortBy}
            sortDir={sortDir}
            onSortByChange={setSortBy}
            onSortDirToggle={toggleSortDir}
          />
          <BookList
            books={books}
            error={error}
            loading={loading}
          />
          <PaginateBooks
            pageNum={pageNum}
            totalPages={totalPages}
            pageSize={pageSize}
            onPageChange={setPageNum}
            onPageSizeChange={setPageSize}
          />
        </div>
      </div>
    </div>
  );
}

export default BooksPage;
