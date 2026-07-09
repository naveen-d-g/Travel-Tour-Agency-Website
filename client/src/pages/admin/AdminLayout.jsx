import React, { useContext } from 'react';
import { Outlet, Navigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { Settings, Map, BookOpen, MessageSquare, Briefcase } from 'lucide-react';

const AdminLayout = () => {
  const { user } = useContext(AuthContext);

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" />;
  }

  return (
    <div className="admin-layout" style={{ display: 'flex', minHeight: '100vh', paddingTop: '5rem' }}>
      <aside className="admin-sidebar glass" style={{ width: '250px', padding: '2rem', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
        <h2 className="heading-md" style={{ marginBottom: '2rem' }}>Admin Panel</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link to="/admin/packages" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'flex-start' }}>
            <Map size={18} /> Manage Packages
          </Link>
          <Link to="/admin/bookings" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'flex-start' }}>
            <Briefcase size={18} /> Manage Bookings
          </Link>
          <Link to="/admin/blogs" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'flex-start' }}>
            <BookOpen size={18} /> Manage Blogs
          </Link>
          <Link to="/admin/enquiries" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'flex-start' }}>
            <MessageSquare size={18} /> View Enquiries
          </Link>
        </nav>
      </aside>
      <main className="admin-content" style={{ flex: 1, padding: '2rem' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
