using Microsoft.AspNetCore.Mvc;
using BookStoreManagementSystem.Models;
using System.Threading.Tasks;

namespace BookStoreManagementSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ContactUsController : ControllerBase
    {
        private readonly BookDBContext _context;
        public ContactUsController(BookDBContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> PostContact([FromBody] ContactUs contact)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            _context.Contacts.Add(contact);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Contact info submitted successfully" });
        }
    }
} 