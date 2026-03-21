import type { Book } from "../types/Book";

type SortBooksProps = {
  sortBy: keyof Book;
  sortDir: "asc" | "desc";
  onSortByChange: (value: keyof Book) => void;
  onSortDirToggle: () => void;
};

function SortBooks({
  sortBy,
  sortDir,
  onSortByChange,
  onSortDirToggle,
}: SortBooksProps) {
  return (
    <div className="sort-controls">
      {/* Sort field selector. */}
      <label>
        Sort by:
        <select
          value={sortBy}
          onChange={(event) =>
            onSortByChange(event.target.value as keyof Book)
          }
        >
          <option value="title">Title</option>
          <option value="author">Author</option>
          <option value="price">Price</option>
          <option value="bookID">Book ID</option>
        </select>
      </label>
      {/* Sort direction toggle. */}
      <button type="button" onClick={onSortDirToggle}>
        {sortDir === "asc" ? "Asc" : "Desc"}
      </button>
    </div>
  );
}

export default SortBooks;
