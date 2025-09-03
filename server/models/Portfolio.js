import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [{ type: String }],
  features: [{ type: String }],
  image: { type: String },
  githubUrl: { type: String },
  liveUrl: { type: String },
  category: { type: String, enum: ['web', 'mobile', 'desktop', 'library'] },
  featured: { type: Boolean, default: false }
}, { timestamps: true });

const experienceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  current: { type: Boolean, default: false },
  description: [{ type: String }],
  technologies: [{ type: String }]
}, { timestamps: true });

const educationSchema = new mongoose.Schema({
  degree: { type: String, required: true },
  institution: { type: String, required: true },
  location: { type: String },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  current: { type: Boolean, default: false },
  gpa: { type: String },
  coursework: [{ type: String }]
}, { timestamps: true });

const skillSchema = new mongoose.Schema({
  category: { type: String, required: true },
  skills: [{ 
    name: { type: String, required: true },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'] }
  }]
});

const codingProfileSchema = new mongoose.Schema({
  platform: { type: String, required: true },
  username: { type: String, required: true },
  profileUrl: { type: String },
  problemsSolved: { type: Number },
  rank: { type: String },
  achievements: [{ type: String }]
});

export const Project = mongoose.model('Project', projectSchema);
export const Experience = mongoose.model('Experience', experienceSchema);
export const Education = mongoose.model('Education', educationSchema);
export const Skill = mongoose.model('Skill', skillSchema);
export const CodingProfile = mongoose.model('CodingProfile', codingProfileSchema);
