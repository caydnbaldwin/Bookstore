import type { Book } from "../types/Book";
import BookForm from "./BookForm";

type NewBookFormProps = {
  onSuccess: () => void;
  onCancel: () => void;
  onSubmit: (book: Book) => Promise<void> | void;
};

const EMPTY_BOOK: Book = {
  bookID: 0,
  title: "",
  author: "",
  publisher: "",
  isbn: "",
  classification: "",
  category: "",
  pageCount: 1,
  price: 0,
};

function NewBookForm({ onSuccess, onCancel, onSubmit }: NewBookFormProps) {
  return (
    <BookForm
      initialBook={EMPTY_BOOK}
      submitLabel="Add Book"
      onSubmit={async (book) => {
        await onSubmit(book);
        onSuccess();
      }}
      onCancel={onCancel}
    />
  );
}

export default NewBookForm;