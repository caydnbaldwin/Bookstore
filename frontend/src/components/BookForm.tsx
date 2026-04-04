import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { Book } from "../types/Book";

type BookFormProps = {
  initialBook: Book;
  submitLabel: string;
  onSubmit: (book: Book) => Promise<void> | void;
  onCancel: () => void;
};

function BookForm({ initialBook, submitLabel, onSubmit, onCancel }: BookFormProps) {
  const [formData, setFormData] = useState<Book>(initialBook);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setFormData(initialBook);
  }, [initialBook]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await onSubmit(formData);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error ? caughtError.message : "Save failed"
      );
      setIsSubmitting(false);
    }
  };

  return (
    <form className="card card-body mb-4" onSubmit={handleSubmit}>
      <h2 className="h4 mb-3">{submitLabel}</h2>
      {error && <p className="text-danger">{error}</p>}

      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            name="title"
            className="form-control"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="author">
            Author
          </label>
          <input
            id="author"
            name="author"
            className="form-control"
            value={formData.author}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="publisher">
            Publisher
          </label>
          <input
            id="publisher"
            name="publisher"
            className="form-control"
            value={formData.publisher}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="isbn">
            ISBN
          </label>
          <input
            id="isbn"
            name="isbn"
            className="form-control"
            value={formData.isbn}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="classification">
            Classification
          </label>
          <input
            id="classification"
            name="classification"
            className="form-control"
            value={formData.classification}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="category">
            Category
          </label>
          <input
            id="category"
            name="category"
            className="form-control"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="pageCount">
            Page Count
          </label>
          <input
            id="pageCount"
            name="pageCount"
            type="number"
            min={1}
            className="form-control"
            value={formData.pageCount}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="price">
            Price
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min={0}
            step="0.01"
            className="form-control"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="d-flex gap-2 mt-4">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {submitLabel}
        </button>
        <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default BookForm;