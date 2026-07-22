import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/blogs');
        setBlogs(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '8rem', paddingBottom: '5rem' }}>
      <h1 className="heading-xl" style={{ textAlign: 'center', marginBottom: '3rem' }}>Travel Blog</h1>
      {blogs.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No blogs published yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3">
          {blogs.map(blog => (
            <div key={blog._id} className="glass" style={{ padding: '1.5rem' }}>
              {blog.image && <img src={blog.image} alt={blog.title} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />}
              <h3 className="heading-md" style={{ marginBottom: '0.5rem' }}>{blog.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--accent)', marginBottom: '1rem' }}>By {blog.author}</p>
              <p style={{ color: 'var(--text-muted)' }}>{blog.content.substring(0, 100)}...</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default Blogs;
