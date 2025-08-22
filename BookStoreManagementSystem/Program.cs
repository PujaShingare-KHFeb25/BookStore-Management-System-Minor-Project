using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using Microsoft.AspNetCore.Identity;
using BookStoreManagementSystem.Models;

var builder = WebApplication.CreateBuilder(args);



builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddDbContext<BookStoreManagementSystem.Models.BookDBContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));


builder.Services.AddIdentity<ApplicationUser, IdentityRole>()
    .AddEntityFrameworkStores<BookDBContext>()
    .AddDefaultTokenProviders();


var MyAllowSpecificOrigins = "_myAllowSpecificOrigins";
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins,
        policy  =>
        {
            policy.WithOrigins("http://localhost:3000")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});


var jwtKey = builder.Configuration["Jwt:Key"] ?? "ThisIsASecretKeyForJwtToken";
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = false,
        ValidateAudience = false,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey))
    };
});

var app = builder.Build();


if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();


app.UseCors(MyAllowSpecificOrigins);

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Apply migrations and create database if it doesn't exist
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<BookDBContext>();
    db.Database.Migrate();

    // Seed default admin user and role
    var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
    var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();
    var adminEmail = "admin@bookstore.com";
    var adminPassword = "Admin@12345";
    var adminRole = "Admin";

    
    if (!await roleManager.RoleExistsAsync(adminRole))
    {
        await roleManager.CreateAsync(new IdentityRole(adminRole));
    }

    
    var duplicateUsers = await db.Users.Where(u => u.Email == adminEmail).ToListAsync();
    if (duplicateUsers.Count > 1)
    {
        
        var userToKeep = duplicateUsers.First();
        var usersToDelete = duplicateUsers.Skip(1).ToList();
        
        foreach (var user in usersToDelete)
        {
            await userManager.DeleteAsync(user);
        }
        
        Console.WriteLine($"Cleaned up {usersToDelete.Count} duplicate admin users.");
    }

    
    var adminUser = await db.Users.FirstOrDefaultAsync(u => u.Email == adminEmail);
    if (adminUser == null)
    {
        adminUser = new ApplicationUser { UserName = adminEmail, Email = adminEmail, EmailConfirmed = true };
        var result = await userManager.CreateAsync(adminUser, adminPassword);
        if (result.Succeeded)
        {
            await userManager.AddToRoleAsync(adminUser, adminRole);
        }
    }
    else
    {
           
        if (!await userManager.IsInRoleAsync(adminUser, adminRole))
        {
            await userManager.AddToRoleAsync(adminUser, adminRole);
        }
    }

    
    if (!db.Books.Any())
    {
        var sampleBooks = new List<Book>
        {
            new Book { Title = "The Great Gatsby", Author = "F. Scott Fitzgerald", Publication = "Scribner", Price = 12.99m, Category = "Fiction", Stock = 15, Location = "A1" },
            new Book { Title = "To Kill a Mockingbird", Author = "Harper Lee", Publication = "Grand Central", Price = 14.99m, Category = "Fiction", Stock = 20, Location = "A2" },
            new Book { Title = "1984", Author = "George Orwell", Publication = "Signet", Price = 11.99m, Category = "Fiction", Stock = 12, Location = "A3" },
            new Book { Title = "Pride and Prejudice", Author = "Jane Austen", Publication = "Penguin", Price = 9.99m, Category = "Fiction", Stock = 18, Location = "A4" },
            new Book { Title = "The Hobbit", Author = "J.R.R. Tolkien", Publication = "Houghton Mifflin", Price = 16.99m, Category = "Fantasy", Stock = 25, Location = "B1" },
            new Book { Title = "The Lord of the Rings", Author = "J.R.R. Tolkien", Publication = "Houghton Mifflin", Price = 24.99m, Category = "Fantasy", Stock = 10, Location = "B2" },
            new Book { Title = "Harry Potter and the Sorcerer's Stone", Author = "J.K. Rowling", Publication = "Scholastic", Price = 19.99m, Category = "Fantasy", Stock = 30, Location = "B3" },
            new Book { Title = "The Catcher in the Rye", Author = "J.D. Salinger", Publication = "Little, Brown", Price = 13.99m, Category = "Fiction", Stock = 8, Location = "A5" },
            new Book { Title = "Animal Farm", Author = "George Orwell", Publication = "Signet", Price = 10.99m, Category = "Fiction", Stock = 14, Location = "A6" },
            new Book { Title = "The Alchemist", Author = "Paulo Coelho", Publication = "HarperOne", Price = 15.99m, Category = "Fiction", Stock = 22, Location = "C1" }
        };

        db.Books.AddRange(sampleBooks);
        await db.SaveChangesAsync();
        Console.WriteLine($"Seeded {sampleBooks.Count} sample books.");
    }
}

app.Run(); 