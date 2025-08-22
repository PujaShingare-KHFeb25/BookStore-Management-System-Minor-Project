import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalBooks: 0,
    lowStockBooks: 0
  });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showBill, setShowBill] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const [ordersRes, booksRes] = await Promise.all([
        axios.get('/api/orders', { headers }),
        axios.get('/api/books', { headers })
      ]);

      setOrders(ordersRes.data);
      setBooks(booksRes.data);

      // Calculate statistics
      const totalRevenue = ordersRes.data.reduce((sum, order) => sum + order.Total, 0);
      const lowStockBooks = booksRes.data.filter(book => book.Stock < 5).length;

      setStats({
        totalOrders: ordersRes.data.length,
        totalRevenue: totalRevenue,
        totalBooks: booksRes.data.length,
        lowStockBooks: lowStockBooks
      });
    } catch (err) {
      setError('Failed to load dashboard data.');
    }
  };

  const generateBill = (order) => {
    setSelectedOrder(order);
    setShowBill(true);
  };

  const printBill = () => {
    window.print();
  };

  const closeBill = () => {
    setShowBill(false);
    setSelectedOrder(null);
  };

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Statistics Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-white bg-primary">
            <div className="card-body">
              <h5 className="card-title">Total Orders</h5>
              <h2 className="card-text">{stats.totalOrders}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-success">
            <div className="card-body">
              <h5 className="card-title">Total Revenue</h5>
              <h2 className="card-text">${stats.totalRevenue.toFixed(2)}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-info">
            <div className="card-body">
              <h5 className="card-title">Total Books</h5>
              <h2 className="card-text">{stats.totalBooks}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-warning">
            <div className="card-body">
              <h5 className="card-title">Low Stock Books</h5>
              <h2 className="card-text">{stats.lowStockBooks}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="card">
        <div className="card-header">
          <h4>Recent Orders</h4>
        </div>
        <div className="card-body">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Total</th>
                <th>Items</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.ID}>
                  <td>#{order.ID}</td>
                  <td>{new Date(order.Date).toLocaleDateString()}</td>
                  <td>{order.CustomerName}</td>
                  <td>{order.CustomerPhone}</td>
                  <td>${order.Total.toFixed(2)}</td>
                  <td>
                    {order.Items && order.Items.map(item => (
                      <div key={item.ID} className="small">
                        {item.Book?.Title || item.BookID} x {item.Quantity}
                      </div>
                    ))}
                  </td>
                  <td>
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => generateBill(order)}
                    >
                      Generate Bill
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bill Modal */}
      {showBill && selectedOrder && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Bill - Order #{selectedOrder.ID}</h5>
                <button type="button" className="btn-close" onClick={closeBill}></button>
              </div>
              <div className="modal-body">
                <div className="row mb-3">
                  <div className="col-6">
                    <h6>Book Store</h6>
                    <p>123 Main Street<br />
                    City, State 12345<br />
                    Phone: (555) 123-4567</p>
                  </div>
                  <div className="col-6 text-end">
                    <h6>Bill To:</h6>
                    <p>{selectedOrder.CustomerName}<br />
                    Phone: {selectedOrder.CustomerPhone}<br />
                    Date: {new Date(selectedOrder.Date).toLocaleDateString()}</p>
                  </div>
                </div>

                <table className="table table-bordered">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.Items && selectedOrder.Items.map(item => (
                      <tr key={item.ID}>
                        <td>{item.Book?.Title || item.BookID}</td>
                        <td>{item.Quantity}</td>
                        <td>${item.Price.toFixed(2)}</td>
                        <td>${(item.Price * item.Quantity).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={3} className="text-end"><strong>Total:</strong></td>
                      <td><strong>${selectedOrder.Total.toFixed(2)}</strong></td>
                    </tr>
                  </tfoot>
                </table>

                <div className="text-center mt-4">
                  <p>Thank you for your purchase!</p>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeBill}>
                  Close
                </button>
                <button type="button" className="btn btn-primary" onClick={printBill}>
                  Print Bill
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Print styles */}
      <style jsx>{`
        @media print {
          .modal-dialog {
            max-width: none;
            margin: 0;
          }
          .modal-content {
            border: none;
            box-shadow: none;
          }
          .modal-header,
          .modal-footer {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard; 