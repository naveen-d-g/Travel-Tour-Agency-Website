import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Packages from './pages/Packages';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminLayout from './pages/admin/AdminLayout';
import AdminPackages from './pages/admin/AdminPackages';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route path="packages" element={<AdminPackages />} />
              <Route path="bookings" element={<div>Manage Bookings Coming Soon</div>} />
              <Route path="blogs" element={<div>Manage Blogs Coming Soon</div>} />
              <Route path="enquiries" element={<div>View Enquiries Coming Soon</div>} />
            </Route>
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
