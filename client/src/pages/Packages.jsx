import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/packages');
        setPackages(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching packages', error);
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '8rem', paddingBottom: '5rem' }}>
      <h1 className="heading-xl" style={{ textAlign: 'center', marginBottom: '3rem' }}>Explore Packages</h1>
      {loading ? (
        <div style={{ textAlign: 'center' }}>Loading...</div>
      ) : (
        <div className="grid md:grid-cols-3">
          {packages.length === 0 ? (
            <div style={{ gridColumn: 'span 3', textAlign: 'center', color: 'var(--text-muted)' }}>No packages found.</div>
          ) : (
            packages.map((pkg) => (
              <div key={pkg._id} className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <h3 className="heading-lg" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{pkg.title}</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1 }}>{pkg.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--accent)' }}>${pkg.price}</span>
                  <button className="btn btn-primary">Book Now</button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Packages;
