import React from 'react';

const About = () => {
  return (
    <div className="container animate-fade-in" style={{ paddingTop: '8rem', paddingBottom: '5rem' }}>
      <div className="glass" style={{ padding: '3rem', textAlign: 'center' }}>
        <h1 className="heading-xl" style={{ marginBottom: '2rem' }}>About Anethix Travel</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
          Anethix Travel is a premier travel and tour agency dedicated to creating unforgettable experiences. 
          With over 15 years of expertise in curating the finest travel itineraries, we take you to the most 
          breathtaking destinations around the globe. Our team of passionate travel experts ensures every 
          journey is seamless, personalized, and memorable.
        </p>
      </div>
    </div>
  );
};

export default About;
