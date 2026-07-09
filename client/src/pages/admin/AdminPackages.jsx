import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const AdminPackages = () => {
  const { token } = useContext(AuthContext);
  const [packages, setPackages] = useState([]);
  const [formData, setFormData] = useState({
    title: '', description: '', destination: '', price: '', duration: '', image: ''
  });
  const [message, setMessage] = useState('');

  const fetchPackages = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/packages');
      setPackages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post('http://localhost:5000/api/packages', formData, config);
      setMessage('Package added successfully!');
      setFormData({ title: '', description: '', destination: '', price: '', duration: '', image: '' });
      fetchPackages();
    } catch (err) {
      setMessage('Failed to add package');
    }
  };

  return (
    <div>
      <h1 className="heading-lg" style={{ marginBottom: '2rem' }}>Manage Tour Packages</h1>
      
      <div className="glass" style={{ padding: '2rem', marginBottom: '3rem' }}>
        <h3 className="heading-md" style={{ marginBottom: '1.5rem' }}>Add New Package</h3>
        {message && <div style={{ marginBottom: '1rem', color: 'var(--success)' }}>{message}</div>}
        
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2">
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Destination</label>
            <input type="text" value={formData.destination} onChange={e => setFormData({...formData, destination: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Price ($)</label>
            <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Duration (Days)</label>
            <input type="number" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} required />
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label>Image URL</label>
            <input type="text" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} />
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label>Description</label>
            <textarea rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ gridColumn: '1 / -1' }}>Add Package</button>
        </form>
      </div>

      <div className="glass" style={{ padding: '2rem' }}>
        <h3 className="heading-md" style={{ marginBottom: '1.5rem' }}>Current Packages</h3>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
              <th style={{ padding: '1rem' }}>Title</th>
              <th style={{ padding: '1rem' }}>Destination</th>
              <th style={{ padding: '1rem' }}>Price</th>
            </tr>
          </thead>
          <tbody>
            {packages.map(pkg => (
              <tr key={pkg._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <td style={{ padding: '1rem' }}>{pkg.title}</td>
                <td style={{ padding: '1rem' }}>{pkg.destination}</td>
                <td style={{ padding: '1rem' }}>${pkg.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPackages;
