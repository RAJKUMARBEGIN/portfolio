import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "Online Quiz Application",
      description: "A comprehensive quiz management system with real-time scoring and user authentication.",
      technologies: ["Java", "Spring Boot", "MySQL", "Maven"],
      features: [
        "Developed an online quiz system with user authentication, quiz management, and real-time scoring",
        "Implemented secure login and registration with password hashing"
      ],
      category: "web",
      featured: true
    },
    {
      title: "Custom Data Structures Library", 
      description: "A comprehensive Java library implementing various data structures with optimized algorithms.",
      technologies: ["Java"],
      features: [
        "Designed and implemented a custom data structures library in Java",
        "Included Stack, Queue, Linked List, Graph traversals, Binary Search Tree"
      ],
      category: "library",
      featured: true
    },
    {
      title: "E-commerce Website Backend",
      description: "RESTful API backend for e-commerce platform with comprehensive features.",
      technologies: ["Java", "Spring Boot", "MySQL", "REST API"],
      features: [
        "Built scalable e-commerce backend using Spring Boot",
        "Developed RESTful APIs for user authentication and product catalog"
      ],
      category: "web",
      featured: true
    }
  ];

  return (
    <section id="projects" style={{ padding: '5rem 0', backgroundColor: 'white' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#111827', marginBottom: '1rem' }}>Projects</h2>
          <div style={{ width: '6rem', height: '4px', backgroundColor: '#2563eb', margin: '0 auto', marginBottom: '2rem' }}></div>
          <p style={{ fontSize: '1.125rem', color: '#4b5563', maxWidth: '48rem', margin: '0 auto' }}>
            Here are some of the projects I've worked on, showcasing my skills in backend development, 
            database management, and API design.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          {projects.map((project, index) => (
            <div
              key={index}
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                transition: 'box-shadow 0.3s'
              }}
            >
              <div style={{
                height: '12rem',
                background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{ textAlign: 'center', color: 'white' }}>
                  <span style={{ fontSize: '2rem' }}>
                    {project.category === 'web' ? '🌐' : project.category === 'library' ? '📚' : '💻'}
                  </span>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginTop: '0.5rem', margin: 0 }}>{project.title}</h3>
                </div>
                {project.featured && (
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    backgroundColor: '#fbbf24',
                    color: '#92400e',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold'
                  }}>
                    Featured
                  </div>
                )}
              </div>

              <div style={{ padding: '1.5rem' }}>
                <p style={{ color: '#4b5563', marginBottom: '1rem', lineHeight: 1.6 }}>{project.description}</p>

                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        style={{
                          padding: '0.25rem 0.5rem',
                          backgroundColor: '#dbeafe',
                          color: '#1e40af',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontWeight: '500'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <h4 style={{ fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>Key Features:</h4>
                  <ul style={{ fontSize: '0.875rem', color: '#4b5563', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {project.features.slice(0, 2).map((feature, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start' }}>
                        <span style={{ color: '#2563eb', marginRight: '0.5rem' }}>•</span>
                        <span style={{ lineHeight: 1.5 }}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.5rem 1rem',
                      backgroundColor: '#2563eb',
                      color: 'white',
                      borderRadius: '8px',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    🔗 Code
                  </button>
                  <button
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.5rem 1rem',
                      border: '1px solid #2563eb',
                      color: '#2563eb',
                      backgroundColor: 'transparent',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    🚀 Demo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
