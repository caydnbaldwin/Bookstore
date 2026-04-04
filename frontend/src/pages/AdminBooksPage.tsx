import { useEffect, useState } from "react";
import Header from "../components/Header";
import type { Book } from "../types/Book";
import {
  addBook,
  deleteBook,
  fetchBooks,
  updateBook,
} from "../api/BooksAPI";
import NewBookForm from "../components/NewBookForm";
import EditBookForm from "../components/EditBookForm";
import PaginateBooks from "../components/PaginateBooks";

function AdminBooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [pageSize, setPageSize] = useState(10);
  const [pageNum, setPageNum] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    const loadBooks = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchBooks({
          pageNum,
          pageSize,
          sortBy: "bookID",
          sortDir: "asc",
          selectedCategories: [],
        });

        setBooks(data.books);
        setTotalPages(Math.ceil(data.totalNumBooks / pageSize));
      } catch (caughtError) {
        setError(
          caughtError instanceof Error ? caughtError.message : "Failed to load books"
        );
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, [pageNum, pageSize, refreshTick]);

  const reloadBooks = () => {
    setShowForm(false);
    setEditingBook(null);
    setRefreshTick((currentValue) => currentValue + 1);
  };

  const handleDelete = async (bookId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) {
      return;
    }

    await deleteBook(bookId);
    reloadBooks();
  };

  if (loading) return <p>Loading books...</p>;
  if (error) return <p className="text-danger">Error: {error}</p>;

  return (
    <div className="container py-4">
      <Header />

      <div className="d-flex align-items-center justify-content-between mb-3">
        <h2 className="h4 mb-0">Admin - Books</h2>
        {!showForm && !editingBook && (
          <button className="btn btn-success" onClick={() => setShowForm(true)}>
            Add Book
          </button>
        )}
      </div>

      {showForm && (
        <NewBookForm
          onSubmit={async (book) => {
            await addBook(book);
          }}
          onSuccess={reloadBooks}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingBook && (
        <EditBookForm
          book={editingBook}
          onSubmit={async (book) => {
            await updateBook(book.bookID, book);
          }}
          onSuccess={reloadBooks}
          onCancel={() => setEditingBook(null)}
        />
      )}

      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Author</th>
              <th>Publisher</th>
              <th>ISBN</th>
              <th>Classification</th>
              <th>Category</th>
              <th>Pages</th>
              <th>Price</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.bookID}>
                <td>{book.bookID}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.publisher}</td>
                <td>{book.isbn}</td>
                <td>{book.classification}</td>
                <td>{book.category}</td>
                <td>{book.pageCount}</td>
                <td>${book.price.toFixed(2)}</td>
                <td className="text-nowrap">
                  <div className="d-grid gap-2">
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        setShowForm(false);
                        setEditingBook(book);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={async () => {
                        await handleDelete(book.bookID);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PaginateBooks
        pageNum={pageNum}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={setPageNum}
        onPageSizeChange={(value) => {
          setPageSize(value);
          setPageNum(1);
        }}
      />
    </div>
  );
}

export default AdminBooksPage;