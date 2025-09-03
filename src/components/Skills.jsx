import React from 'react';

const Skills = () => {
  const skills = [
    {
      category: "Languages",
      skills: [
        { name: "Java", level: "Advanced" },
        { name: "Python", level: "Intermediate" },
        { name: "SQL (MySQL)", level: "Intermediate" },
        { name: "MongoDB", level: "Intermediate" },
        { name: "JavaScript", level: "Intermediate" },
        { name: "HTML/CSS", level: "Intermediate" }
      ]
    },
    {
      category: "Frameworks",
      skills: [
        { name: "Spring Boot", level: "Advanced" },
        { name: "Spring Data JPA", level: "Advanced" },
        { name: "Spring Security", level: "Intermediate" },
        { name: "Spring MVC", level: "Intermediate" }
      ]
    },
    {
      category: "Developer Tools",
      skills: [
        { name: "Git/GitHub", level: "Advanced" },
        { name: "Docker", level: "Intermediate" },
        { name: "VS Code", level: "Advanced" },
        { name: "IntelliJ", level: "Advanced" },
        { name: "Postman", level: "Advanced" }
      ]
    }
  ];

  const codingProfiles = [
    { platform: "LeetCode", username: "raj-kumar", problemsSolved: 150 },
    { platform: "GeeksforGeeks", username: "raj-kumar", problemsSolved: 150 },
    { platform: "Unstop", username: "raj-kumar", problemsSolved: 120 }
  ];

  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'languages': return '💻';
      case 'frameworks': return '🔧';
      case 'developer tools': return '⚙️';
      default: return '💻';
    }
  };

  const getSkillLevelWidth = (level) => {
    switch (level.toLowerCase()) {
      case 'expert': return '100%';
      case 'advanced': return '85%';
      case 'intermediate': return '70%';
      case 'beginner': return '50%';
      default: return '70%';
    }
  };

  return (
    <section id="skills" style={{ padding: '5rem 0', backgroundColor: '#f9fafb' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#111827', marginBottom: '1rem' }}>Skills & Expertise</h2>
          <div style={{ width: '6rem', height: '4px', backgroundColor: '#2563eb', margin: '0 auto', marginBottom: '2rem' }}></div>
          <p style={{ fontSize: '1.125rem', color: '#4b5563', maxWidth: '48rem', margin: '0 auto' }}>
            A comprehensive overview of my technical skills and coding achievements across various platforms.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          {skills.map((skillCategory, index) => (
            <div
              key={index}
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                padding: '1.5rem',
                transition: 'box-shadow 0.3s'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '1.5rem', marginRight: '0.75rem' }}>
                  {getCategoryIcon(skillCategory.category)}
                </span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#111827' }}>{skillCategory.category}</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {skillCategory.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: '500', color: '#111827' }}>{skill.name}</span>
                      <span style={{ fontSize: '0.875rem', color: '#4b5563' }}>{skill.level}</span>
                    </div>
                    <div style={{ width: '100%', backgroundColor: '#e5e7eb', borderRadius: '9999px', height: '8px' }}>
                      <div
                        style={{
                          height: '8px',
                          borderRadius: '9999px',
                          backgroundColor: skill.level === 'Advanced' ? '#2563eb' : '#eab308',
                          width: getSkillLevelWidth(skill.level),
                          transition: 'width 1s ease-in-out'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Coding Profiles */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          padding: '2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
            <span style={{ fontSize: '2rem', marginRight: '0.75rem' }}>🏆</span>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827' }}>Coding Achievements</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {codingProfiles.map((profile, index) => (
              <div
                key={index}
                style={{
                  textAlign: 'center',
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%)',
                  borderRadius: '12px',
                  border: '1px solid #bfdbfe'
                }}
              >
                <div style={{
                  width: '4rem',
                  height: '4rem',
                  backgroundColor: '#2563eb',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem auto'
                }}>
                  <span style={{ color: 'white', fontWeight: 'bold', fontSize: '1.125rem' }}>
                    {profile.platform.charAt(0)}
                  </span>
                </div>
                <h4 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>{profile.platform}</h4>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb', marginBottom: '0.25rem' }}>
                  {profile.problemsSolved}+
                </div>
                <p style={{ color: '#4b5563', fontSize: '0.875rem' }}>Problems Solved</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
