using Microsoft.EntityFrameworkCore;

namespace Bookstore.API.Data
{
    // EF Core database context for the bookstore.
    public class BookDbContext : DbContext
    {
        public BookDbContext(DbContextOptions<BookDbContext> options) : base(options)
        {

        }

        // Books table.
        public DbSet<Book> Books { get; set; }
    }
}
