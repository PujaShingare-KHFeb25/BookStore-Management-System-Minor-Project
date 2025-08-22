using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace BookStoreManagementSystem.Models
{
    public class Order
    {
        [Key]
        public int ID { get; set; }
        [JsonPropertyName("date")]
        public DateTime Date { get; set; } = DateTime.Now;
        [JsonPropertyName("customerName")]
        public string CustomerName { get; set; }
        [JsonPropertyName("customerPhone")]
        public string CustomerPhone { get; set; }
        [JsonPropertyName("total")]
        public decimal Total { get; set; }
        [JsonPropertyName("items")]
        public List<OrderItem> Items { get; set; } = new List<OrderItem>();
    }

    public class OrderItem
    {
        [Key]
        public int ID { get; set; }
        [ForeignKey("Order")]
        public int OrderID { get; set; }
        [JsonIgnore]
        public Order? Order { get; set; }
        [ForeignKey("Book")]
        public int BookID { get; set; }
        [JsonIgnore]
        public Book? Book { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }
    }
} 