import type { Book } from "../types/Book";
import { useLocation, useNavigate } from "react-router-dom";

type BookListProps = {
  books: Book[];
  loading: boolean;
  error: string | null;
};

function BookList({
  books,
  loading,
  error,
}: BookListProps) {
  const navigate = useNavigate();
  const location = useLocation();

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p className="text-danger">Error: {error}</p>;
  }

  if (books.length === 0) {
    return <p>No books matched your current filters.</p>;
  }

  return (
    <div className="d-grid gap-3">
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
    </div>
  )
}

export default BookList;