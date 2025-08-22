using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BookStoreManagementSystem.Models;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System;

namespace BookStoreManagementSystem.Controllers
{
    [ApiController]
    [Route("api/orders")]
    public class OrderController : ControllerBase
    {
        private readonly BookDBContext _context;
        public OrderController(BookDBContext context)
        {
            _context = context;
        }

        // GET: api/orders
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Order>>> GetOrders()
        {
            return await _context.Orders.Include(o => o.Items).ThenInclude(i => i.Book).ToListAsync();
        }

        // GET: api/orders/{id}
        [HttpGet("{id}")]
        public async Task<ActionResult<Order>> GetOrder(int id)
        {
            var order = await _context.Orders.Include(o => o.Items).ThenInclude(i => i.Book).FirstOrDefaultAsync(o => o.ID == id);
            if (order == null)
                return NotFound();
            return order;
        }

        // POST: api/orders
        [HttpPost]
        public async Task<ActionResult<Order>> CreateOrder([FromBody] Order order)
        {
            if (order == null || order.Items == null || !order.Items.Any())
                return BadRequest("Order must have at least one item.");

            // Check stock and update
            foreach (var item in order.Items)
            {
                var book = await _context.Books.FindAsync(item.BookID);
                if (book == null)
                    return BadRequest($"Book with ID {item.BookID} not found.");
                if (book.Stock < item.Quantity)
                    return BadRequest($"Not enough stock for book '{book.Title}'.");
                book.Stock -= item.Quantity;
                item.Price = book.Price;
            }

            order.Date = DateTime.Now;
            order.Total = order.Items.Sum(i => i.Price * i.Quantity);
            _context.Orders.Add(order);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetOrder), new { id = order.ID }, order);
        }
    }
} 