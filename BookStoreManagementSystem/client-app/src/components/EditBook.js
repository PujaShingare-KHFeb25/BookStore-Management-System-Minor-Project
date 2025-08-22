import React, { useState, useEffect } from 'react';
import axios from 'axios';

const defaultBook = {
  ID: '',
  Title: '',
  Author: '',
  Publication: '',
  Price: '',
  Category: '',
  Stock: '',
  Location: ''
};

const normalizeBook = (book) => {
  const idValue = Number(book?.ID || book?.id || 0);
  return {
    ID: idValue,
    id: idValue,
    Title: book?.Title || book?.title || '',
    Author: book?.Author || book?.author || '',
    Publication: book?.Publication || book?.publication || '',
    Price: Number(book?.Price || book?.price || 0),
    Category: book?.Category || book?.category || '',
    Stock: Number(book?.Stock || book?.stock || 0),
    Location: book?.Location || book?.location || ''
  };
};

const EditBook = ({ book, onUpdate, onCancel }) => {
  const [form, setForm] = useState(book ? normalizeBook(book) : defaultBook);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setForm(book ? normalizeBook(book) : defaultBook);
    console.log('EditBook received book:', book);
    console.log('Normalized form state:', book ? normalizeBook(book) : defaultBook);
  }, [book]);

  if (!book || !(book.ID || book.id)) {
    return <div>Book not found or has been deleted.</div>;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const token = localStorage.getItem('token');
    const payload = { ...form, id: form.ID }; // Ensure both ID and id are sent
    console.log('Submitting payload:', payload); // Debug log


    try {
      await axios.put(`http://localhost:5000/api/books/${form.ID}`, payload, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setSuccess('Book updated successfully!');
      if (onUpdate) onUpdate(form);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update book.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Book</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <div className="mb-3">
        <label>Title</label>
        <input name="Title" value={form.Title} onChange={handleChange} className="form-control" required />
      </div>
      <div className="mb-3">
        <label>Author</label>
        <input name="Author" value={form.Author} onChange={handleChange} className="form-control" required />
      </div>
      <div className="mb-3">
        <label>Publication</label>
        <input name="Publication" value={form.Publication} onChange={handleChange} className="form-control" />
      </div>
      <div className="mb-3">
        <label>Price</label>
        <input name="Price" type="number" value={form.Price} onChange={handleChange} className="form-control" required />
      </div>
      <div className="mb-3">
        <label>Category</label>
        <input name="Category" value={form.Category} onChange={handleChange} className="form-control" />
      </div>
      <div className="mb-3">
        <label>Stock</label>
        <input name="Stock" type="number" value={form.Stock} onChange={handleChange} className="form-control" />
      </div>
      <div className="mb-3">
        <label>Location</label>
        <input name="Location" value={form.Location} onChange={handleChange} className="form-control" />
      </div>
      <button type="submit" className="btn btn-primary">Save</button>
      {onCancel && <button type="button" className="btn btn-secondary ms-2" onClick={onCancel}>Cancel</button>}
    </form>
  );
};

export default EditBook; 