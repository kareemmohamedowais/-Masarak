export type UserRole = 'student' | 'employer' | 'guest';

export interface Course {
  id: string;
  title: string;
  provider: string;
  duration: string;
  rating: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  jobRelevance: number; // 0-100
  image: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  matchScore: number; // 0-100
  skills: string[];
  type: 'Full-time' | 'Contract' | 'Remote';
}

export interface Skill {
  name: string;
  level: number; // 0-100
  target: number; // Market demand level
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface PathwayStep {
  id: string;
  title: string;
  status: 'completed' | 'in-progress' | 'locked';
  type: 'course' | 'project' | 'certification' | 'job';
  description: string;
}

export interface CareerTrack {
  id: string;
  role: string;
  salaryRange: string;
  growthRate: string; // e.g. "+15%"
  matchScore: number;
  description: string;
  acquiredSkills: string[];
  missingSkills: string[];
  learningPath: {
    step: string;
    duration: string;
    type: 'course' | 'project';
  }[];
}