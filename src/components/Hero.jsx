import React from 'react';

const Hero = () => {
  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%)',
      paddingTop: '5rem'
    }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', textAlign: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
          {/* Profile Image */}
          <div style={{
            width: '12rem',
            height: '12rem',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #0d84e0ff 0%, #09b6d1ff 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '4px solid white',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <span style={{ fontSize: '4rem', fontWeight: 'bold', color: 'white' }}>RK</span>
          </div>

          {/* Name and Title */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h1 style={{ 
              fontSize: '4rem', 
              fontWeight: 'bold', 
              color: '#111827',
              margin: 0,
              lineHeight: 1.1
            }}>
              Raj Kumar
            </h1>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontSize: '1.5rem',
              color: '#2563eb'
            }}>
              <span>💻</span>
              <span>Java Developer</span>
              <span>☕</span>
            </div>

            <p style={{
              fontSize: '1.25rem',
              color: '#4b5563',
              maxWidth: '48rem',
              margin: '0 auto',
              lineHeight: 1.6
            }}>
              Passionate Java Developer with expertise in Spring Boot, RESTful APIs, and database management. 
              Currently pursuing BTech in Information Technology and building scalable backend solutions.
            </p>
          </div>

          {/* Contact Info */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            color: '#4b5563',
            fontSize: '1rem'
          }}>
            <span>📱 93452 66446</span>
            <span>📧 rajkumar6702@gmail.com</span>
            <span>📍 Coimbatore, India</span>
          </div>

          {/* Social Links */}
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '0.75rem',
                backgroundColor: 'white',
                borderRadius: '50%',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                color: '#374151',
                textDecoration: 'none',
                transition: 'all 0.3s'
              }}
            >
              🔗 GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/raj-kumar-137717307"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '0.75rem',
                backgroundColor: 'white',
                borderRadius: '50%',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                color: '#374151',
                textDecoration: 'none',
                transition: 'all 0.3s'
              }}
            >
              💼 LinkedIn
            </a>
            <a
              href="mailto:rajkumar6702@gmail.com"
              style={{
                padding: '0.75rem',
                backgroundColor: 'white',
                borderRadius: '50%',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                color: '#374151',
                textDecoration: 'none',
                transition: 'all 0.3s'
              }}
            >
              ✉️ Email
            </a>
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                padding: '0.75rem 2rem',
                backgroundColor: '#2563eb',
                color: 'white',
                borderRadius: '9999px',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s'
              }}
            >
              Get In Touch
            </button>
            
            <button
              style={{
                padding: '0.75rem 2rem',
                border: '2px solid #2563eb',
                color: '#2563eb',
                backgroundColor: 'transparent',
                borderRadius: '9999px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              📄 Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
