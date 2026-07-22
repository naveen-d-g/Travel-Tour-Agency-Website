import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const AdminEnquiries = () => {
  const { token } = useContext(AuthContext);
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get('http://localhost:5000/api/enquiries', config);
        setEnquiries(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchEnquiries();
  }, [token]);

  return (
    <div>
      <h1 className="heading-lg" style={{ marginBottom: '2rem' }}>Customer Enquiries</h1>
      <div className="glass" style={{ padding: '2rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
              <th style={{ padding: '1rem' }}>Name</th>
              <th style={{ padding: '1rem' }}>Email</th>
              <th style={{ padding: '1rem' }}>Subject</th>
              <th style={{ padding: '1rem' }}>Message</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map(enq => (
              <tr key={enq._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <td style={{ padding: '1rem' }}>{enq.name}</td>
                <td style={{ padding: '1rem' }}>{enq.email}</td>
                <td style={{ padding: '1rem' }}>{enq.subject}</td>
                <td style={{ padding: '1rem' }}>{enq.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default AdminEnquiries;
