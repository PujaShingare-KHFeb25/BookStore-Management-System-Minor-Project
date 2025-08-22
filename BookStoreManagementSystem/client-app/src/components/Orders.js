import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { getCurrentUser } from '../services/BookService';
import './Order.css'; // Import the CSS here

const Orders = () => {
  const [books, setBooks] = useState([]);
  const [orderItems, setOrderItems] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderTotal, setOrderTotal] = useState(0);
  const [orderHistory, setOrderHistory] = useState([]);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    fetchBooks();
    fetchOrders();
    fetchUser();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/books', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setBooks(res.data);
    } catch (err) {
      setError('Failed to load books.');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/orders', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setOrderHistory(res.data);
    } catch (err) {
      setError('Failed to load order history.');
    }
  };

  const fetchUser = async () => {
    try {
      const user = await getCurrentUser();
      setCurrentUser(user);
    } catch (err) {
      setCurrentUser(null);
    }
  };

  const handleAddItem = (book) => {
    if (orderItems.some(item => item.BookID === book.ID || item.BookID === book.id)) return;
    setOrderItems([...orderItems, {
      BookID: book.ID || book.id,
      Title: book.Title || book.title,
      Price: book.Price || book.price,
      Quantity: 1,
      Stock: book.Stock || book.stock || 0
    }]);
  };

  const handleQuantityChange = (index, value) => {
    const items = [...orderItems];
    const qty = Math.max(1, Math.min(Number(value), items[index].Stock));
    items[index].Quantity = qty;
    setOrderItems(items);
  };

  const handleRemoveItem = (index) => {
    const items = [...orderItems];
    items.splice(index, 1);
    setOrderItems(items);
  };

  useEffect(() => {
    const total = orderItems.reduce((sum, item) => sum + item.Price * item.Quantity, 0);
    setOrderTotal(total);
  }, [orderItems]);

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!customerName || !customerPhone || orderItems.length === 0) {
      setError('Please enter customer info and add at least one item.');
      return;
    }
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/orders', {
        CustomerName: customerName,
        CustomerPhone: customerPhone,
        Items: orderItems.map(item => ({ BookID: item.BookID, Quantity: item.Quantity })),
      }, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setSuccess('Order placed successfully!');
      setOrderItems([]);
      setCustomerName('');
      setCustomerPhone('');
      fetchBooks();
      fetchOrders();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order.');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? 'Invalid Date' : date.toLocaleString();
    } catch {
      return 'Invalid Date';
    }
  };

  return (
    <div className="container mt-4">
      <h2>Orders / New Order</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmitOrder} className="mb-4">
        <div className="mb-3">
          <input
            type="text"
            className="form-control order-input"
            placeholder="Customer Name"
            value={customerName}
            onChange={e => setCustomerName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="text"
            className="form-control order-input"
            placeholder="Customer Phone"
            value={customerPhone}
            onChange={e => setCustomerPhone(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Add Book to Order:</label>
          {loading ? (
            <div className="alert alert-info">Loading books...</div>
          ) : (
            <select className="form-select order-input" onChange={e => {
              const book = books.find(b => (b.ID || b.id) === Number(e.target.value));
              if (book) handleAddItem(book);
            }} value="">
              <option value="">Select a book... ({books.length} available)</option>
              {books.map(book => (
                <option key={book.ID || book.id} value={book.ID || book.id}>
                  {(book.Title || book.title) + ' (Stock: ' + (book.Stock || book.stock || 0) + ')'}
                </option>
              ))}
            </select>
          )}
        </div>

        {orderItems.length > 0 && (
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {orderItems.map((item, idx) => (
                <tr key={item.BookID}>
                  <td>{item.Title}</td>
                  <td>{item.Price}</td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      max={item.Stock}
                      value={item.Quantity}
                      onChange={e => handleQuantityChange(idx, e.target.value)}
                      className="form-control"
                      style={{ width: 80 }}
                    />
                  </td>
                  <td>{item.Price * item.Quantity}</td>
                  <td>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleRemoveItem(idx)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3}><strong>Total</strong></td>
                <td colSpan={2}><strong>{orderTotal}</strong></td>
              </tr>
            </tfoot>
          </table>
        )}

        <button type="submit" className="btn btn-success" disabled={orderItems.length === 0}>Place Order</button>
      </form>

      <h3>Order History</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Customer</th>
            <th>Phone</th>
            <th>Total</th>
            <th>Items</th>
          </tr>
        </thead>
        <tbody>
          {orderHistory
            .filter(order =>
              currentUser && (order.customerName || order.CustomerName) === currentUser.username
            )
            .map(order => (
              <tr key={order.ID}>
                <td>{formatDate(order.date || order.Date)}</td>
                <td>{order.customerName || order.CustomerName}</td>
                <td>{order.customerPhone || order.CustomerPhone}</td>
                <td>{order.total || order.Total}</td>
                <td>
                  {(order.items || order.Items)?.map(item => (
                    <div key={item.ID}>{item.Book?.Title || item.BookID} {item.Quantity || item.quantity}</div>
                  ))}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
