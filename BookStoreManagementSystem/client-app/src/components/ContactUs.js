import React, { useState } from 'react';
import axios from 'axios';
import './ContactUs.css'; 

const ContactUs = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.post('http://localhost:5000/api/contactus', form);
      setSubmitted(true);
    } catch (err) {
      setError('Failed to send message. Please try again.');
    }
  };

  return (
    <div className="contact-container">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Contact Us</h2>
        <p>You will hear from us at the earliest!</p>

        {submitted ? (
          <div className="alert alert-success">Thank you for contacting us!</div>
        ) : (
          <>
            {error && <div className="alert alert-danger">{error}</div>}
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Any comment or your query"
              value={form.message}
              rows="4"
              onChange={handleChange}
              required
            />
            <button type="submit">Send</button>
          </>
        )}
        <p className="contact-info">You can also contact us at <strong>181-1711-322</strong></p>
      </form>
    </div>
  );
};

export default ContactUs;
