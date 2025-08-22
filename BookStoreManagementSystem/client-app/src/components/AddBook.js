import React, { useState } from 'react';
import BookList from './BookList';
import './AddBook.css';

const AddBook = ({ onAdd, books = [], onEdit, onDelete, onSearch }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await onAdd({ title, author, price: parseFloat(price) });
      setSuccess('Book added successfully!');
      setTitle('');
      setAuthor('');
      setPrice('');
    } catch (err) {
      setError(err?.message || 'Failed to add book.');
    }
  };

  return (
    <>
      <form className="addbook-form" onSubmit={handleSubmit}>
        <h2>Add Book</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control addbook-input"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Author</label>
          <input
            type="text"
            className="form-control addbook-input"
            value={author}
            onChange={e => setAuthor(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Price</label>
          <input
            type="number"
            className="form-control addbook-input"
            value={price}
            onChange={e => setPrice(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-success">Add Book</button>
      </form>

      <div className="mt-4">
        <BookList books={books} onEdit={onEdit} onDelete={onDelete} onSearch={onSearch} />
      </div>
    </>
  );
};

export default AddBook;
