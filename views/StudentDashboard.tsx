import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { PlayCircle, Award, Target, Briefcase, ChevronRight, Star } from 'lucide-react';
import { Course, Job, Skill } from '../types';

interface StudentDashboardProps {
  onNavigate: (tab: string) => void;
  onNotify: (msg: string, type: 'success' | 'info') => void;
}

const SKILL_DATA: Skill[] = [
  { name: 'React', level: 85, target: 90 },
  { name: 'TypeScript', level: 60, target: 85 },
  { name: 'Node.js', level: 45, target: 70 },
  { name: 'UX Design', level: 75, target: 60 },
  { name: 'DevOps', level: 30, target: 65 },
];

const RECOMMENDED_COURSES: Course[] = [
  {
    id: '1', title: 'Advanced TypeScript Patterns', provider: 'TechMastery', duration: '6h 30m',
    rating: 4.8, level: 'Advanced', category: 'Development', jobRelevance: 95, image: 'https://picsum.photos/100/100?random=4'
  },
  {
    id: '2', title: 'Node.js Microservices', provider: 'CloudCamp', duration: '12h',
    rating: 4.6, level: 'Intermediate', category: 'Backend', jobRelevance: 88, image: 'https://picsum.photos/100/100?random=5'
  }
];

const JOB_MATCHES: Job[] = [
  {
    id: '1', title: 'Frontend Engineer', company: 'TechFlow Solutions', location: 'Remote',
    salary: '$90k - $120k', matchScore: 92, skills: ['React', 'TypeScript'], type: 'Full-time'
  },
  {
    id: '2', title: 'Junior Full Stack Dev', company: 'StartUp Inc', location: 'New York, NY',
    salary: '$80k - $100k', matchScore: 85, skills: ['Node.js', 'React'], type: 'Full-time'
  }
];

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onNavigate, onNotify }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, Alex! 👋</h1>
          <p className="text-slate-500">You're on track to become a Full Stack Engineer.</p>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm flex items-center gap-2">
            <Target className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium">Goal Progress: 65%</span>
          </div>
          <div className="px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm flex items-center gap-2">
            <Award className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium">1,240 XP</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Column - Learning & Path */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Learning Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <PlayCircle className="w-5 h-5 text-blue-600" />
                Continue Learning
              </h2>
              <button onClick={() => onNavigate('courses')} className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <div className="relative w-full sm:w-48 h-28 rounded-xl overflow-hidden group">
                <img src="https://picsum.photos/400/250?random=10" alt="Course" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="w-10 h-10 text-white" />
                </div>
              </div>
              <div className="flex-1 w-full">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-slate-900">Advanced React Design Patterns</h3>
                  <span className="text-xs font-medium text-slate-500">2h 15m remaining</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full mb-3">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <p className="text-sm text-slate-500 mb-3">Next Lesson: Higher Order Components vs Hooks</p>
                <button 
                  onClick={() => onNotify("Opening course player...", "info")}
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Resume Course
                </button>
              </div>
            </div>
          </div>

          {/* Recommended Courses */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Recommended for You</h2>
            <div className="space-y-4">
              {RECOMMENDED_COURSES.map(course => (
                <div 
                  key={course.id} 
                  onClick={() => onNotify(`Added ${course.title} to your list!`, "success")}
                  className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer"
                >
                  <img src={course.image} alt={course.title} className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h4 className="font-semibold text-slate-900">{course.title}</h4>
                      <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                        {course.jobRelevance}% Relevance
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{course.provider} • {course.level}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-xs text-slate-600 font-medium">{course.rating}</span>
                      <span className="text-xs text-slate-400">• {course.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Sidebar Column - Stats & Jobs */}
        <div className="space-y-8">
          
          {/* Skill Gap Analysis */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
             <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-900">Skill Gap Analysis</h2>
                <p className="text-xs text-slate-500">Current vs Market Demand</p>
             </div>
             <div className="h-64 w-full -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILL_DATA}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 10 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar name="You" dataKey="level" stroke="#2563eb" fill="#3b82f6" fillOpacity={0.5} />
                  <Radar name="Target" dataKey="target" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ fontSize: '12px' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
             </div>
             <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-100">
               <div className="text-xs font-semibold text-red-700 uppercase mb-1">Focus Area</div>
               <p className="text-sm text-red-600">You need +25 points in Node.js to qualify for 40% more jobs.</p>
             </div>
          </div>

          {/* Job Matches */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-slate-900">Top Job Matches</h2>
              <Briefcase className="w-5 h-5 text-slate-400" />
            </div>
            <div className="space-y-3">
              {JOB_MATCHES.map(job => (
                <div 
                  key={job.id} 
                  onClick={() => onNotify("Application drafted!", "success")}
                  className="group p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold text-slate-900 text-sm group-hover:text-blue-700">{job.title}</h4>
                    <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">
                      {job.matchScore}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mb-2">{job.company}</p>
                  <div className="flex gap-2">
                    {job.skills.map(s => (
                      <span key={s} className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => onNavigate('jobs')}
              className="w-full mt-4 py-2 text-sm text-slate-600 font-medium hover:text-blue-600 flex items-center justify-center gap-1 transition-colors"
            >
              View all matches <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};