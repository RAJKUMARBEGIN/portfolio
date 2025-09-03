import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: "Java Developer Intern",
      company: "Innobyte Services",
      location: "Remote",
      startDate: "2025-01-01",
      endDate: "2025-02-28",
      description: [
        "Worked as a Java Developer Intern at Innobyte Services, where I contributed to developing and maintaining backend solutions using Java and Spring Boot.",
        "Gained experience in writing optimized SQL queries and managing relational databases.",
        "Integrated RESTful APIs to enhance application functionality."
      ],
      technologies: ["Java", "Spring Boot", "SQL", "REST APIs"]
    }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <section id="experience" style={{ padding: '5rem 0', backgroundColor: '#f9fafb' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#111827', marginBottom: '1rem' }}>Experience</h2>
          <div style={{ width: '6rem', height: '4px', backgroundColor: '#2563eb', margin: '0 auto' }}></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {experiences.map((exp, index) => (
            <div
              key={index}
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                padding: '2rem',
                transition: 'box-shadow 0.3s'
              }}
            >
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '1.5rem', marginRight: '0.75rem' }}>💼</span>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', margin: 0 }}>{exp.title}</h3>
                </div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#2563eb', marginBottom: '0.5rem' }}>{exp.company}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', color: '#4b5563' }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span style={{ marginRight: '0.5rem' }}>📍</span>
                    <span>{exp.location}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span style={{ marginRight: '0.5rem' }}>📅</span>
                    <span>
                      {formatDate(exp.startDate)} - {exp.endDate ? formatDate(exp.endDate) : 'Present'}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <h5 style={{ fontWeight: '600', color: '#111827', marginBottom: '0.75rem' }}>Key Responsibilities & Achievements:</h5>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {exp.description.map((item, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start' }}>
                        <span style={{ color: '#2563eb', marginRight: '0.75rem', marginTop: '0.25rem' }}>•</span>
                        <span style={{ color: '#374151', lineHeight: 1.6 }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 style={{ fontWeight: '600', color: '#111827', marginBottom: '0.75rem' }}>Technologies Used:</h5>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {exp.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        style={{
                          padding: '0.25rem 0.75rem',
                          backgroundColor: '#dbeafe',
                          color: '#1e40af',
                          borderRadius: '9999px',
                          fontSize: '0.875rem',
                          fontWeight: '500'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
