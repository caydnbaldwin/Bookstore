import { useEffect, useState } from "react";
import type { Book } from "../types/Book";
import { useLocation, useNavigate } from "react-router-dom";

type BookListProps = {
  sortBy: keyof Book;
  sortDir: "asc" | "desc";
  pageNum: number;
  pageSize: number;
  onTotalpagesChange: (total: number) => void;
  selectedCategories: string[];
};

function BookList({
  sortBy, 
  sortDir,
  pageNum,
  pageSize,
  onTotalpagesChange,
  selectedCategories
}: BookListProps) {
  // Local state for books, paging, and sorting.
  const [books, setBooks] = useState<Book[]>([]);
  const navigate = useNavigate();
  const location = useLocation();
  

  // Fetch a page of books whenever paging or sorting changes.
  useEffect(() => {
    const fetchBooks = async () => {
      // Build repeated category query params expected by the backend API.
      const categoryParams = selectedCategories
        .map((category) => `bookCategory=${encodeURIComponent(category)}`)
        .join("&");

      const response = await fetch(
        `https://localhost:5000/Book/AllBooks?pageNum=${pageNum}&pageSize=${pageSize}&sortBy=${sortBy}&sortDir=${sortDir}${selectedCategories.length ? `&${categoryParams}` : ""}`
      );
      const data = await response.json();
      setBooks(data.books);
      onTotalpagesChange(Math.ceil(data.totalNumBooks / pageSize));
    };

    fetchBooks();
  }, [pageSize, pageNum, sortBy, sortDir, onTotalpagesChange, selectedCategories]);

  return (
    <>
      {/* Render each returned book as a card with add-to-cart navigation. */}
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

            <button
              className="btn btn-success"
              onClick={() => 
                navigate(
                  `/addToCart/${encodeURIComponent(book.title)}/${book.bookID}/${book.price}`,
                  {
                    state: { returnTo: `${location.pathname}${location.search}` },
                  }
                )
              }
            >
              {/* TODO: Consider changing wording to "Expand" or "See more" */}
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </>
  )
}

export default BookList;