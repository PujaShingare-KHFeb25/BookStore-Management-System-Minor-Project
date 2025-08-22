import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import BookList from './components/BookList';
import AddBook from './components/AddBook';
import EditBook from './components/EditBook';
import AppNavbar from './components/Navbar';
import About from './components/About';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import Orders from './components/Orders';
import AdminDashboard from './components/AdminDashboard';
import HomePage from './components/HomePage';
import { getBooks, addBook, updateBook, deleteBook, register, login, getBookById, getCurrentUser } from './services/BookService';

function Home({ books, editingBook, handleAddBook, handleEditBook, handleUpdateBook, handleDeleteBook, handleCancelEdit, isAuthenticated, onSearch, userRole }) {
  if (!isAuthenticated) {
    return <div className="container mt-4"></div>;
  }
  return (
    <div className="container mt-4">
      {editingBook ? (
        <EditBook book={editingBook} onUpdate={handleUpdateBook} onCancel={handleCancelEdit} />
      ) : (
        userRole === 'Admin' && <AddBook onAdd={handleAddBook} books={books} onEdit={handleEditBook} onDelete={handleDeleteBook} onSearch={onSearch} />
      )}
    </div>
  );
}

function App() {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      fetchUserInfo();
      fetchBooks();
    }
  }, []);

  const fetchUserInfo = async () => {
    try {
      const userInfo = await getCurrentUser();
      setUserRole(userInfo.role);
    } catch (error) {
      console.error('Failed to fetch user info:', error);
      // If token is invalid, clear it
      localStorage.removeItem('token');
      setIsAuthenticated(false);
      setUserRole('');
    }
  };

  const fetchBooks = async () => {
    if (isAuthenticated) {
      const data = await getBooks();
      setBooks(data);
    }
  };

  const handleAddBook = async (book) => {
    await addBook(book);
    fetchBooks();
  };

  const handleEditBook = async (book) => {
    try {
      const fullBook = await getBookById(book.ID || book.id);
      setEditingBook(fullBook);
    } catch (err) {
      alert('Book not found or has been deleted.');
      setEditingBook(null);
    }
  };

  const handleUpdateBook = async (book) => {
    await updateBook(book);
    setEditingBook(null);
    fetchBooks();
  };

  const handleDeleteBook = async (id) => {
    await deleteBook(id);
    fetchBooks();
  };

  const handleCancelEdit = () => {
    setEditingBook(null);
  };

  const handleSearch = async (search) => {
    if (isAuthenticated) {
      const data = await getBooks(search);
      setBooks(data);
    }
  };

  // Auth handlers
  const handleSignUp = async (form) => {
    const result = await register({
      username: form.username,
      email: form.email,
      password: form.password
    });
    if (result.message) {
      alert(result.message);
    } else if (result.length && result[0].description) {
      alert(result[0].description);
    }
  };
  const handleSignIn = async (email, password) => {
    try {
      const response = await login(email, password);
      localStorage.setItem('token', response.token);
      setIsAuthenticated(true);
      setUserRole(response.role || 'User');
      fetchBooks();
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUserRole('');
    setBooks([]);
  };

  function RequireAuth({ children }) {
    return isAuthenticated ? children : <Navigate to="/signin" replace />;
  }

  return (
    <Router>
      <AppNavbar isAuthenticated={isAuthenticated} onLogout={handleLogout} userRole={userRole} />
      <Routes>
        <Route path="/" element={
          <RequireAuth>
            <Home books={books} editingBook={editingBook} handleAddBook={handleAddBook} handleEditBook={handleEditBook} handleUpdateBook={handleUpdateBook} handleDeleteBook={handleDeleteBook} handleCancelEdit={handleCancelEdit} isAuthenticated={isAuthenticated} onSearch={handleSearch} userRole={userRole} />
          </RequireAuth>
        } />
        <Route path="/orders" element={
          <RequireAuth>
            <Orders />
          </RequireAuth>
        } />
        <Route path="/admin" element={
          <RequireAuth>
            <AdminDashboard />
          </RequireAuth>
        } />
        {/* Public routes */}
        <Route path="/home" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/signup" element={<SignUp onSignUp={handleSignUp} />} />
        <Route path="/signin" element={<SignIn onSignIn={handleSignIn} />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
