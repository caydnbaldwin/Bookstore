import type { Book } from "../types/Book";
import BookForm from "./BookForm";

type EditBookFormProps = {
  book: Book;
  onSuccess: () => void;
  onCancel: () => void;
  onSubmit: (book: Book) => Promise<void> | void;
};

function EditBookForm({ book, onSuccess, onCancel, onSubmit }: EditBookFormProps) {
  return (
    <BookForm
      initialBook={book}
      submitLabel="Update Book"
      onSubmit={async (updatedBook) => {
        await onSubmit(updatedBook);
        onSuccess();
      }}
      onCancel={onCancel}
    />
  );
}

export default EditBookForm;