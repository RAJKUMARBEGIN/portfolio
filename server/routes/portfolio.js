import express from 'express';
import { Project, Experience, Education, Skill, CodingProfile } from '../models/Portfolio.js';

const router = express.Router();

// Get all projects
router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get featured projects
router.get('/projects/featured', async (req, res) => {
  try {
    const projects = await Project.find({ featured: true }).sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all experience
router.get('/experience', async (req, res) => {
  try {
    const experience = await Experience.find().sort({ startDate: -1 });
    res.json(experience);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get education
router.get('/education', async (req, res) => {
  try {
    const education = await Education.find().sort({ startDate: -1 });
    res.json(education);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get skills
router.get('/skills', async (req, res) => {
  try {
    const skills = await Skill.find();
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get coding profiles
router.get('/coding-profiles', async (req, res) => {
  try {
    const profiles = await CodingProfile.find();
    res.json(profiles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Seed data endpoint (for initial setup)
router.post('/seed', async (req, res) => {
  try {
    // Clear existing data
    await Project.deleteMany({});
    await Experience.deleteMany({});
    await Education.deleteMany({});
    await Skill.deleteMany({});
    await CodingProfile.deleteMany({});

    // Seed projects based on resume
    const projects = [
      {
        title: "Online Quiz Application",
        description: "A comprehensive quiz management system with real-time scoring and user authentication.",
        technologies: ["Java", "Spring Boot", "MySQL", "Maven"],
        features: [
          "Developed an online quiz system with user authentication, quiz management, and real-time scoring",
          "Implemented secure login and registration with password hashing",
          "Designed an admin panel for creating, editing, and deleting quizzes with multiple-choice questions",
          "Enabled users to take quizzes, receive immediate feedback, and track their progress",
          "Utilized Spring Data JPA with MySQL for efficient database management and data persistence",
          "Ensured error handling and input validation to enhance user experience"
        ],
        image: "/images/quiz-app.jpg",
        category: "web",
        featured: true
      },
      {
        title: "Custom Data Structures Library",
        description: "A comprehensive Java library implementing various data structures with optimized algorithms.",
        technologies: ["Java"],
        features: [
          "Designed and implemented a custom data structures library in Java",
          "Included Stack, Queue, Linked List, Graph (DFS and BFS traversal), Binary Search Tree, and HashMap",
          "Optimized algorithms for efficient operations and enhanced functionality of each data structure",
          "Developed reusable and extensible code to ensure scalability and ease of integration into larger applications",
          "Applied object-oriented programming principles to design and structure the library components effectively"
        ],
        image: "/images/data-structures.jpg",
        category: "library",
        featured: true
      },
      {
        title: "E-commerce Website Backend",
        description: "RESTful API backend for e-commerce platform with comprehensive features.",
        technologies: ["Java", "Spring Boot", "MySQL", "Maven", "REST API"],
        features: [
          "Built the backend of an e-commerce platform using Spring Boot, focusing on scalability and performance",
          "Developed RESTful APIs for user authentication, product catalog management, and order processing",
          "Designed and optimized relational database schemas in MySQL for efficient data management"
        ],
        image: "/images/ecommerce-backend.jpg",
        category: "web",
        featured: true
      }
    ];

    const experience = [
      {
        title: "Java Developer Intern",
        company: "Innobyte Services",
        location: "Remote",
        startDate: new Date("2025-01-01"),
        endDate: new Date("2025-02-28"),
        description: [
          "Worked as a Java Developer Intern at Innobyte Services, where I contributed to developing and maintaining backend solutions using Java and Spring Boot.",
          "Gained experience in writing optimized SQL queries and managing relational databases.",
          "Integrated RESTful APIs to enhance application functionality."
        ],
        technologies: ["Java", "Spring Boot", "SQL", "REST APIs"]
      }
    ];

    const education = [
      {
        degree: "BTech Information Technology",
        institution: "Government College of Technology",
        location: "Coimbatore -641 013",
        startDate: new Date("2023-08-01"),
        endDate: new Date("2026-05-01"),
        current: true
      }
    ];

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
          { name: "Visual Studio", level: "Intermediate" },
          { name: "PyCharm", level: "Intermediate" },
          { name: "IntelliJ", level: "Advanced" },
          { name: "Eclipse", level: "Intermediate" },
          { name: "Postman", level: "Advanced" }
        ]
      },
      {
        category: "Libraries",
        skills: [
          { name: "Spring Data JPA", level: "Advanced" },
          { name: "Spring Security", level: "Intermediate" },
          { name: "Spring MVC", level: "Intermediate" }
        ]
      }
    ];

    const codingProfiles = [
      {
        platform: "LeetCode",
        username: "raj-kumar",
        problemsSolved: 150,
        achievements: ["Solved 150+ problems"]
      },
      {
        platform: "GeeksforGeeks",
        username: "raj-kumar",
        problemsSolved: 150,
        achievements: ["Solved 150+ problems"]
      },
      {
        platform: "Unstop",
        username: "raj-kumar",
        problemsSolved: 120,
        achievements: ["100 Days Coding Sprint", "Solved 120 problems"]
      }
    ];

    // Insert data
    await Project.insertMany(projects);
    await Experience.insertMany(experience);
    await Education.insertMany(education);
    await Skill.insertMany(skills);
    await CodingProfile.insertMany(codingProfiles);

    res.json({ message: 'Database seeded successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
