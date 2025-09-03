import React from 'react';

const About = () => {
  return (
    <section id="about" style={{ padding: '5rem 0', backgroundColor: 'white' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#111827', marginBottom: '1rem' }}>About Me</h2>
          <div style={{ width: '6rem', height: '4px', backgroundColor: '#2563eb', margin: '0 auto' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p style={{ fontSize: '1.125rem', color: '#4b5563', lineHeight: 1.7 }}>
              I'm a passionate Java Developer currently pursuing my BTech in Information Technology 
              at Government College of Technology, Coimbatore. With a strong foundation in backend 
              development, I specialize in creating robust and scalable applications using Java and Spring Boot.
            </p>
            
            <p style={{ fontSize: '1.125rem', color: '#4b5563', lineHeight: 1.7 }}>
              My journey in software development has been driven by curiosity and a desire to solve 
              complex problems. I have hands-on experience in developing RESTful APIs, managing databases, 
              and implementing secure authentication systems.
            </p>

            <p style={{ fontSize: '1.125rem', color: '#4b5563', lineHeight: 1.7 }}>
              When I'm not coding, you can find me solving algorithmic challenges on platforms like 
              LeetCode and GeeksforGeeks, where I've solved over 150+ problems and completed coding sprints.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Education Card */}
            <div style={{ 
              background: 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%)', 
              padding: '1.5rem', 
              borderRadius: '12px', 
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' 
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.5rem', marginRight: '0.75rem' }}>🎓</span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', margin: 0 }}>Education</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <p style={{ fontWeight: '500', color: '#111827', margin: 0 }}>BTech Information Technology</p>
                <div style={{ display: 'flex', alignItems: 'center', color: '#4b5563' }}>
                  <span style={{ marginRight: '0.5rem' }}>📍</span>
                  <span>Government College of Technology, Coimbatore</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', color: '#4b5563' }}>
                  <span style={{ marginRight: '0.5rem' }}>📅</span>
                  <span>Aug 2023 - May 2026</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ 
                backgroundColor: 'white', 
                padding: '1rem', 
                borderRadius: '12px', 
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', 
                border: '1px solid #f3f4f6',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>150+</div>
                <div style={{ fontSize: '0.875rem', color: '#4b5563' }}>Problems Solved</div>
              </div>
              <div style={{ 
                backgroundColor: 'white', 
                padding: '1rem', 
                borderRadius: '12px', 
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', 
                border: '1px solid #f3f4f6',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>3+</div>
                <div style={{ fontSize: '0.875rem', color: '#4b5563' }}>Projects Built</div>
              </div>
            </div>

            {/* Interests */}
            <div style={{ 
              background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)', 
              padding: '1.5rem', 
              borderRadius: '12px', 
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' 
            }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.75rem' }}>Interests</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['Backend Development', 'Data Structures', 'Algorithms', 'Database Design', 'API Development'].map((interest) => (
                  <span key={interest} style={{ 
                    padding: '0.5rem 0.75rem', 
                    backgroundColor: 'white', 
                    borderRadius: '9999px', 
                    fontSize: '0.875rem', 
                    color: '#374151', 
                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' 
                  }}>
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
