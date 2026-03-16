type PaginateBooksProps = {
  pageNum: number;
  totalPages: number;
  pageSize: number;
  onPageChange: (value: number) => void;
  onPageSizeChange: (value: number) => void;
};

function PaginateBooks({
  pageNum,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: PaginateBooksProps) {
  return (
    <>
      {/* Page navigation controls. */}
      <div>
        <button
          onClick={() => onPageChange(pageNum - 1)}
          disabled={pageNum === 1}
        >
          Previous
        </button>
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index + 1}
            onClick={() => onPageChange(index + 1)}
            disabled={pageNum === index + 1}
          >
            {index + 1}
          </button>
        ))}
        <button
          disabled={pageNum === totalPages}
          onClick={() => onPageChange(pageNum + 1)}
        >
          Next
        </button>
      </div>
      {/* Page size selector. */}
      <label>
        Results per page:
        <select
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="20">20</option>
        </select>
      </label>
    </>
  );
}

export default PaginateBooks;
