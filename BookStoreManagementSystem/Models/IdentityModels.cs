using Microsoft.AspNetCore.Identity;

namespace BookStoreManagementSystem.Models
{
    // Add profile data for application users by adding properties to the ApplicationUser class
    public class ApplicationUser : IdentityUser
    {
        public string Role { get; set; } = "User";
    }

    public class Book
    {
        public int ID { get; set; }
        public string? Title { get; set; }
        public string? Author { get; set; }
        public string? Publication { get; set; }
        public decimal Price { get; set; }
        public string? Category { get; set; }
        public int Stock { get; set; }
        public string? Location { get; set; }
    }
}