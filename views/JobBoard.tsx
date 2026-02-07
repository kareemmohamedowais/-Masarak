import React, { useState } from 'react';
import { Search, MapPin, DollarSign, Briefcase, Building, Filter, Heart, CheckCircle2 } from 'lucide-react';
import { Job } from '../types';

interface JobBoardProps {
  onNotify: (msg: string, type: 'success' | 'info') => void;
}

// Simulated user skills for matching logic
const USER_SKILLS = ['React', 'TypeScript', 'Node.js', 'Figma', 'AWS', 'Agile'];

const MOCK_JOBS: Job[] = [
  {
    id: '1', title: 'Frontend Engineer', company: 'TechFlow Solutions', location: 'Remote',
    salary: '$90k - $120k', matchScore: 92, skills: ['React', 'TypeScript'], type: 'Full-time'
  },
  {
    id: '2', title: 'Junior Full Stack Dev', company: 'StartUp Inc', location: 'New York, NY',
    salary: '$80k - $100k', matchScore: 85, skills: ['Node.js', 'React'], type: 'Full-time'
  },
  {
    id: '3', title: 'UX Designer', company: 'Creative Studio', location: 'San Francisco, CA',
    salary: '$95k - $130k', matchScore: 78, skills: ['Figma', 'Prototyping'], type: 'Full-time'
  },
  {
    id: '4', title: 'DevOps Engineer', company: 'Cloud Systems', location: 'Remote',
    salary: '$110k - $150k', matchScore: 65, skills: ['AWS', 'Docker'], type: 'Contract'
  },
  {
    id: '5', title: 'Product Manager', company: 'InnovateCorp', location: 'Austin, TX',
    salary: '$100k - $140k', matchScore: 60, skills: ['Agile', 'Strategy'], type: 'Full-time'
  }
];

export const JobBoard: React.FC<JobBoardProps> = ({ onNotify }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [jobType, setJobType] = useState('All');

  const filteredJobs = MOCK_JOBS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = jobType === 'All' || job.type === jobType;
    return matchesSearch && matchesType;
  });

  const handleApply = (jobTitle: string, company: string) => {
    onNotify(`Application sent for ${jobTitle} at ${company}!`, 'success');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header & Search */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Find Your Dream Job</h1>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by job title or company..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700"
            >
              <option value="All">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Contract">Contract</option>
              <option value="Remote">Remote</option>
            </select>
          </div>
        </div>
      </div>

      {/* Job Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.length === 0 ? (
           <div className="col-span-full text-center py-12 text-slate-500 bg-white rounded-2xl border border-slate-200">
             <Briefcase className="w-12 h-12 mx-auto mb-3 text-slate-300" />
             No jobs found matching your criteria.
           </div>
        ) : (
          filteredJobs.map(job => (
            <div key={job.id} className="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 transition-all hover:shadow-xl hover:-translate-y-1 flex flex-col overflow-hidden group">
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                   <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center border border-slate-100 text-blue-600 font-bold text-xl shadow-sm">
                    {job.company.charAt(0)}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                    job.matchScore > 80 ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                    job.matchScore > 60 ? 'bg-yellow-50 text-yellow-700 border-yellow-100' : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}>
                    {job.matchScore}% Match
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">{job.title}</h3>
                <div className="flex items-center gap-1 text-slate-500 text-sm mb-4">
                  <Building className="w-3 h-3" />
                  {job.company}
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                     <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                     {job.salary}
                  </div>
                   <div className="flex items-center gap-2 text-xs text-slate-500">
                     <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                     {job.type}
                  </div>
                </div>

                <div className="mt-auto">
                   <p className="text-xs font-semibold text-slate-900 mb-2 uppercase tracking-wide">Skills Required</p>
                   <div className="flex flex-wrap gap-2">
                    {job.skills.map(s => {
                      const hasSkill = USER_SKILLS.includes(s);
                      return (
                        <span key={s} className={`px-2 py-1 text-xs rounded-lg font-medium border flex items-center gap-1 ${
                          hasSkill 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                            : 'bg-slate-50 text-slate-600 border-slate-100'
                        }`}>
                          {hasSkill && <CheckCircle2 className="w-3 h-3" />}
                          {s}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex gap-3">
                 <button 
                    onClick={() => onNotify('Job saved to favorites', 'info')}
                    className="p-2.5 border border-slate-200 text-slate-500 rounded-xl hover:bg-white hover:text-red-500 hover:border-red-100 transition-colors bg-white"
                  >
                    <Heart className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleApply(job.title, job.company)}
                    className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium shadow-lg shadow-blue-600/20 transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    Apply Now
                  </button>
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
};