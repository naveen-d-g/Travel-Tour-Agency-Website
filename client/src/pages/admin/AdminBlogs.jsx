import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const AdminBlogs = () => {
  const { token } = useContext(AuthContext);
  const [blogs, setBlogs] = useState([]);
  const [formData, setFormData] = useState({ title: '', content: '', image: '', author: '' });

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/blogs');
      setBlogs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post('http://localhost:5000/api/blogs', formData, config);
      setFormData({ title: '', content: '', image: '', author: '' });
      fetchBlogs();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="heading-lg" style={{ marginBottom: '2rem' }}>Manage Blogs</h1>
      
      <div className="glass" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h2 className="heading-md" style={{ marginBottom: '1.5rem' }}>Create New Blog Post</h2>
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2">
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Author</label>
            <input type="text" value={formData.author} onChange={(e) => setFormData({...formData, author: e.target.value})} required />
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label>Image URL</label>
            <input type="text" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} />
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label>Content</label>
            <textarea rows="4" value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})} required></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ gridColumn: '1 / -1' }}>Publish Blog</button>
        </form>
      </div>

      <div className="glass" style={{ padding: '2rem' }}>
        <h2 className="heading-md" style={{ marginBottom: '1.5rem' }}>Existing Blogs</h2>
        <div className="grid">
          {blogs.map(blog => (
            <div key={blog._id} style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', marginBottom: '1rem' }}>
              <strong>{blog.title}</strong> - By {blog.author}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default AdminBlogs;
