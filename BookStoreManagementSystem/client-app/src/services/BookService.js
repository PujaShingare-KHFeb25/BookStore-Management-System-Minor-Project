import axios from 'axios';

const API_URL = 'http://localhost:5000/api/books';
const AUTH_URL = 'http://localhost:5000/api/account';

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const getBooks = async (search) => {
  let url = API_URL;
  if (search && search.trim() !== '') {
    url += `?search=${encodeURIComponent(search)}`;
  }
  const response = await axios.get(url, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return response.data;
};

export const addBook = async (book) => {
  const response = await axios.post(API_URL, book, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return response.data;
};

export const updateBook = async (book) => {
  const response = await axios.put(`${API_URL}/${book.id}`, book, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return response.data;
};

export const deleteBook = async (id) => {
  await axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeaders(),
  });
};

export const register = async (user) => {
  const response = await axios.post(`${AUTH_URL}/register`, {
    Username: user.username,
    Email: user.email,
    Password: user.password
  });
  return response.data;
};

export const login = async (email, password) => {
  const response = await axios.post(`${AUTH_URL}/login`, {
    UsernameOrEmail: email,
    Password: password
  });
  return response.data;
};

export const getBookById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await axios.get(`${AUTH_URL}/me`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return response.data;
}; 