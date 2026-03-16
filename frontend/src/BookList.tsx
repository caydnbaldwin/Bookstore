import { useEffect, useState } from "react";
import PaginateBooks from "./PaginateBooks";
import SortBooks from "./SortBooks";
import type { Book } from "./types/Book";

function BookList() {
  // Local state for books, paging, and sorting.
  const [books, setBooks] = useState<Book[]>([]);
  const [pageSize, setPageSize] = useState<number>(5);
  const [pageNum, setPageNum] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [sortBy, setSortBy] = useState<keyof Book>("bookID");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  // Fetch a page of books whenever paging or sorting changes.
  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch(
        `https://localhost:5000/Book/AllBooks?pageNum=${pageNum}&pageSize=${pageSize}&sortBy=${sortBy}&sortDir=${sortDir}`
      );
      const data = await response.json();
      setBooks(data.books);
      setTotalPages(Math.ceil(data.totalNumBooks / pageSize));
    };

    fetchBooks();
  }, [pageSize, pageNum, sortBy, sortDir]);

  return (
    <>
      {/* Sorting controls. */}
      <SortBooks
        sortBy={sortBy}
        sortDir={sortDir}
        onSortByChange={(value) => {
          setSortBy(value);
          setPageNum(1);
        }}
        onSortDirToggle={() => {
          setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
          setPageNum(1);
        }}
      />
      {/* Book cards. */}
      {books.map((book) => (
        <div id="bookCard" className="card" key={book.bookID}>
          <h3 className="card-title">{book.title}</h3>
          <div className="card-body">
            <ul className="list-unstyled">
              <li>
                <strong>Author: </strong>
                {book.author}
              </li>
              <li>
                <strong>Publisher: </strong>
                {book.publisher}
              </li>
              <li>
                <strong>ISBN: </strong>
                {book.isbn}
              </li>
              <li>
                <strong>Classification: </strong>
                {book.classification}
              </li>
              <li>
                <strong>Category: </strong>
                {book.category}
              </li>
              <li>
                <strong>Page Count: </strong>
                {book.pageCount}
              </li>
              <li>
                <strong>Price: </strong>
                ${book.price}
              </li>
            </ul>
          </div>
        </div>
      ))}
      {/* Pagination controls. */}
      <PaginateBooks
        pageNum={pageNum}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={(value) => setPageNum(value)}
        onPageSizeChange={(value) => {
          setPageSize(value);
          setPageNum(1);
        }}
      />
    </>
  )
}

export default BookList;