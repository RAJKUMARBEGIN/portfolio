import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: '🔗', href: 'https://github.com', label: 'GitHub' },
    { icon: '💼', href: 'https://www.linkedin.com/in/raj-kumar-137717307', label: 'LinkedIn' },
    { icon: '📧', href: 'mailto:rajkumar6702@gmail.com', label: 'Email' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ backgroundColor: '#111827', color: 'white' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '3rem 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {/* Brand Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#60a5fa' }}>Raj Kumar</h3>
            <p style={{ color: '#9ca3af', lineHeight: 1.6 }}>
              Java Developer passionate about building scalable backend solutions 
              and solving complex problems through code.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '2.5rem',
                    height: '2.5rem',
                    backgroundColor: '#1f2937',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '1.125rem',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.color = '#60a5fa';
                    e.target.style.backgroundColor = '#374151';
                    e.target.style.transform = 'scale(1.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.color = '#9ca3af';
                    e.target.style.backgroundColor = '#1f2937';
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    const element = document.querySelector(`#${item.toLowerCase()}`);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#9ca3af',
                    cursor: 'pointer',
                    textAlign: 'left',
                    padding: '0.25rem 0',
                    transition: 'color 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.color = '#60a5fa'}
                  onMouseOut={(e) => e.target.style.color = '#9ca3af'}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Get In Touch</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#9ca3af' }}>
              <p>📧 rajkumar6702@gmail.com</p>
              <p>📱 +91 93452 66446</p>
              <p>📍 Coimbatore, India</p>
            </div>
            <div style={{ paddingTop: '1rem' }}>
              <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                Currently pursuing BTech IT at Government College of Technology
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={{
          borderTop: '1px solid #1f2937',
          marginTop: '2rem',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9ca3af' }}>
            <span>© {currentYear} Raj Kumar. Made with</span>
            <span style={{ color: '#ef4444' }}>❤️</span>
            <span>using React & Spring Boot</span>
          </div>
          
          <button
            onClick={scrollToTop}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#9ca3af',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s'
            }}
            onMouseOver={(e) => e.target.style.color = '#60a5fa'}
            onMouseOut={(e) => e.target.style.color = '#9ca3af'}
          >
            <span>⬆️</span>
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
