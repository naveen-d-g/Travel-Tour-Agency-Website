import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Users } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="section hero animate-fade-in" style={{ paddingTop: '10rem', textAlign: 'center' }}>
        <div className="container">
          <h1 className="heading-xl" style={{ marginBottom: '1.5rem' }}>Discover Your Next Adventure</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Explore the world's most breathtaking destinations with our curated travel packages. We craft unforgettable experiences.
          </p>
          <Link to="/packages" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
            Explore Packages
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section animate-fade-in delay-100" style={{ padding: '2rem 0' }}>
        <div className="container">
          <div className="glass grid md:grid-cols-3" style={{ padding: '3rem', textAlign: 'center' }}>
            <div>
              <MapPin size={40} color="var(--accent)" style={{ margin: '0 auto 1rem' }} />
              <h3 className="heading-lg">50+</h3>
              <p style={{ color: 'var(--text-muted)' }}>Destinations</p>
            </div>
            <div>
              <Users size={40} color="var(--accent)" style={{ margin: '0 auto 1rem' }} />
              <h3 className="heading-lg">10k+</h3>
              <p style={{ color: 'var(--text-muted)' }}>Happy Travelers</p>
            </div>
            <div>
              <Calendar size={40} color="var(--accent)" style={{ margin: '0 auto 1rem' }} />
              <h3 className="heading-lg">15+</h3>
              <p style={{ color: 'var(--text-muted)' }}>Years Experience</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
