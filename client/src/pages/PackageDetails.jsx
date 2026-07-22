import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Calendar, MapPin, DollarSign, Clock } from 'lucide-react';

const PackageDetails = () => {
  const { id } = useParams();
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [pkg, setPkg] = useState(null);
  const [travelers, setTravelers] = useState(1);
  const [travelDate, setTravelDate] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/packages/${id}`);
        setPkg(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPackage();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post('http://localhost:5000/api/bookings', {
        packageId: pkg._id,
        travelers,
        travelDate,
        totalPrice: pkg.price * travelers
      }, config);
      setMessage('Booking request submitted successfully! Check your email (console) for confirmation.');
    } catch (err) {
      setMessage('Failed to submit booking.');
    }
  };

  if (!pkg) return <div className="container" style={{paddingTop: '8rem'}}>Loading...</div>;

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '8rem', paddingBottom: '5rem' }}>
      <div className="grid md:grid-cols-2" style={{ gap: '2rem' }}>
        <div className="glass" style={{ padding: '2rem' }}>
          <img src={pkg.image} alt={pkg.title} style={{ width: '100%', borderRadius: '12px', marginBottom: '1.5rem' }} />
          <h1 className="heading-lg">{pkg.title}</h1>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            <MapPin size={18} /> {pkg.destination}
          </p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Clock size={18} /> {pkg.duration} Days
          </p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '1.25rem', color: 'var(--accent)' }}>
            <DollarSign size={20} /> {pkg.price} per person
          </p>
          <h3 className="heading-md">Description</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{pkg.description}</p>
        </div>
        
        <div className="glass" style={{ padding: '2rem', height: 'fit-content' }}>
          <h2 className="heading-md" style={{ marginBottom: '1.5rem' }}>Book This Tour</h2>
          {message && <div style={{ color: 'var(--success)', marginBottom: '1rem' }}>{message}</div>}
          <form onSubmit={handleBooking} className="grid">
            <div className="form-group">
              <label>Travel Date</label>
              <input type="date" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Number of Travelers</label>
              <input type="number" min="1" value={travelers} onChange={(e) => setTravelers(e.target.value)} required />
            </div>
            <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', marginBottom: '1rem' }}>
              <strong>Total Price: </strong> ${pkg.price * travelers}
            </div>
            <button type="submit" className="btn btn-primary">Submit Booking Request</button>
          </form>
        </div>
      </div>
    </div>
  );
};
export default PackageDetails;
