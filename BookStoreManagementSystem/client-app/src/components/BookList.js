import React, { useState } from 'react';

const BookList = ({ books, onEdit, onDelete, onSearch }) => {
  const [search, setSearch] = useState('');

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    if (onSearch) onSearch(e.target.value);
  };

  return (
    <div>
      <h2>Book List</h2>
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search by title, author, or category..."
          value={search}
          onChange={handleSearchChange}
        />
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id || book.ID}>
              <td>{book.title || book.Title}</td>
              <td>{book.author || book.Author}</td>
              <td>{book.price || book.Price}</td>
              <td>
                <button className="btn btn-primary btn-sm" onClick={() => onEdit(book)}>Edit</button>
                <button className="btn btn-danger btn-sm ms-2" onClick={() => onDelete(book.id || book.ID)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookList; 