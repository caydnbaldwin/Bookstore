using Bookstore.API.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Bookstore.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class BookController : ControllerBase
    {
        private BookDbContext _BookContext;
        public BookController(BookDbContext temp) => _BookContext = temp;

        [HttpGet("AllBooks")]
        // Return a paged list of books with optional filtering and sorting.
        public IActionResult GetBooks(int pageNum = 1, int pageSize = 5, string sortBy = "title", string sortDir = "asc", [FromQuery] List<string>? bookCategory = null)
        {
            // Build the base query for sorting and paging.
            var query = _BookContext.Books.AsQueryable();

            // Apply category filters when one or more categories are selected.
            if (bookCategory != null && bookCategory.Any())
            {
                query = query.Where(book => bookCategory.Contains(book.Category));
            }

            // Apply sorting based on the requested field and direction.
            if (sortBy.Equals("title", StringComparison.OrdinalIgnoreCase))
            {
                query = sortDir.Equals("desc", StringComparison.OrdinalIgnoreCase)
                    ? query.OrderByDescending(book => book.Title)
                    : query.OrderBy(book => book.Title);
            }
            else if (sortBy.Equals("author", StringComparison.OrdinalIgnoreCase))
            {
                query = sortDir.Equals("desc", StringComparison.OrdinalIgnoreCase)
                    ? query.OrderByDescending(book => book.Author)
                    : query.OrderBy(book => book.Author);
            }
            else if (sortBy.Equals("price", StringComparison.OrdinalIgnoreCase))
            {
                query = sortDir.Equals("desc", StringComparison.OrdinalIgnoreCase)
                    ? query.OrderByDescending(book => book.Price)
                    : query.OrderBy(book => book.Price);
            }
            else
            {
                query = sortDir.Equals("desc", StringComparison.OrdinalIgnoreCase)
                    ? query.OrderByDescending(book => book.BookID)
                    : query.OrderBy(book => book.BookID);
            }

            // Get total count after filtering/sorting.
            var totalNumBooks = query.Count();

            // Apply paging to the sorted query.
            var books = query
                .Skip((pageNum - 1) * pageSize)
                .Take(pageSize)
                .ToList();
            
            // Shape the API response payload.
            var bookListData = new
            {
                Books = books,
                TotalNumBooks = totalNumBooks
            };

            return Ok(bookListData);
        }

        [HttpGet("GetBookCategories")]
        // Return all distinct book categories for filter options.
        public IActionResult GetBookCategories()
        {
            var bookCategories = _BookContext.Books
                .Select(book => book.Category)
                .Distinct()
                .ToList();

            return Ok(bookCategories);
        }
    }
}