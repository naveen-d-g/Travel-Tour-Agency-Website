import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/enquiries', formData);
      setStatus('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus('Failed to send message.');
    }
  };

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '8rem', maxWidth: '600px' }}>
      <div className="glass" style={{ padding: '2rem' }}>
        <h2 className="heading-lg" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Contact Us</h2>
        {status && <div style={{ color: 'var(--success)', marginBottom: '1rem', textAlign: 'center' }}>{status}</div>}
        <form onSubmit={handleSubmit} className="grid">
          <div className="form-group">
            <label>Name</label>
            <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Subject</label>
            <input type="text" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows="4" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} required></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
