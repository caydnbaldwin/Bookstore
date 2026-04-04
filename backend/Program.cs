using Bookstore.API.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Register API controllers and OpenAPI metadata.
builder.Services.AddControllers();
builder.Services.AddOpenApi();

// Configure EF Core to use the SQLite connection string from config.
builder.Services.AddDbContext<BookDbContext>(options => options.UseSqlite(builder.Configuration.GetConnectionString("BookConnection")));

// Enable CORS for requests from the frontend app.
builder.Services.AddCors(options =>
    options.AddPolicy("AllowBookstoreFrontend",
    policy =>
    {
        policy.AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader();
    }
    )
);

var app = builder.Build();

// Expose OpenAPI endpoints only in development.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

// Allow the Vite frontend origin during local development.
app.UseCors("AllowBookstoreFrontend");

app.UseHttpsRedirection();

app.UseAuthorization();

// Map attribute-routed API controllers.
app.MapControllers();

app.Run();
