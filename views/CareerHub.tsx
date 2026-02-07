import React from 'react';
import { TrendingUp, DollarSign, CheckCircle2, XCircle, ArrowRight, Compass, BookOpen, Code, ChevronRight, Lock } from 'lucide-react';
import { CareerTrack } from '../types';

interface CareerHubProps {
  onNotify: (msg: string, type: 'success' | 'info') => void;
  onNavigate: (tab: string) => void;
  isGuest?: boolean;
}

const CAREER_TRACKS: CareerTrack[] = [
  {
    id: '1',
    role: 'Full Stack Engineer',
    salaryRange: '$95k - $145k',
    growthRate: '+22%',
    matchScore: 65,
    description: 'High demand for engineers proficient in both frontend React ecosystems and server-side Node.js architectures.',
    acquiredSkills: ['React', 'JavaScript', 'CSS', 'Git'],
    missingSkills: ['Node.js', 'PostgreSQL', 'AWS', 'System Design'],
    learningPath: [
      { step: 'Advanced Node.js Patterns', duration: '4 weeks', type: 'course' },
      { step: 'Build a SaaS API', duration: '2 weeks', type: 'project' },
      { step: 'AWS Cloud Practitioner', duration: '3 weeks', type: 'course' }
    ]
  },
  {
    id: '2',
    role: 'AI Solutions Architect',
    salaryRange: '$130k - $180k',
    growthRate: '+45%',
    matchScore: 30,
    description: 'Bridge the gap between business needs and LLM implementation. Requires deep knowledge of Python and Cloud infrastructure.',
    acquiredSkills: ['Git', 'JavaScript'],
    missingSkills: ['Python', 'TensorFlow', 'RAG Pipelines', 'LangChain'],
    learningPath: [
      { step: 'Python for Data Science', duration: '6 weeks', type: 'course' },
      { step: 'Intro to LLMs', duration: '3 weeks', type: 'course' },
      { step: 'Deploy AI Chatbot', duration: '4 weeks', type: 'project' }
    ]
  },
  {
    id: '3',
    role: 'Frontend Specialist',
    salaryRange: '$85k - $130k',
    growthRate: '+12%',
    matchScore: 88,
    description: 'Focus on UI/UX implementation, accessibility, and performance optimization for modern web applications.',
    acquiredSkills: ['React', 'JavaScript', 'CSS', 'Figma', 'TypeScript'],
    missingSkills: ['Next.js', 'Web Performance'],
    learningPath: [
      { step: 'Next.js 14 Masterclass', duration: '2 weeks', type: 'course' },
      { step: 'Performance Optimization', duration: '1 week', type: 'project' }
    ]
  }
];

export const CareerHub: React.FC<CareerHubProps> = ({ onNotify, onNavigate, isGuest = false }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm font-medium mb-4">
            <TrendingUp className="w-4 h-4" />
            Market Insights Live
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Your Career Compass</h1>
          <p className="text-slate-300 text-lg">
            {isGuest 
              ? "Explore trending career tracks and see what skills top employers are looking for right now."
              : "Based on your current skills, we've identified the top 3 trending career tracks that maximize your earning potential and market readiness."}
          </p>
        </div>
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-overlay filter blur-[100px] opacity-30 translate-x-1/4 -translate-y-1/4"></div>
        <div className="absolute bottom-0 right-20 w-64 h-64 bg-emerald-500 rounded-full mix-blend-overlay filter blur-[80px] opacity-20 translate-y-1/4"></div>
      </div>

      {/* Trending Tracks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {CAREER_TRACKS.map((track) => (
          <div key={track.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col overflow-hidden group">
            
            {/* Card Header */}
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{track.role}</h3>
                  <div className="flex items-center gap-3 mt-2 text-sm text-slate-500">
                    <span className="flex items-center gap-1 text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded">
                      <TrendingUp className="w-3 h-3" /> {track.growthRate}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3" /> {track.salaryRange}
                    </span>
                  </div>
                </div>
                {/* Match Score Indicator */}
                <div className="relative flex flex-col items-center justify-center">
                  {isGuest ? (
                    <div className="relative flex flex-col items-center justify-center">
                      <div className="w-14 h-14 rounded-full border-4 border-slate-100 flex items-center justify-center bg-slate-50">
                         <Lock className="w-5 h-5 text-slate-300" />
                      </div>
                      <span className="absolute -bottom-2 text-[10px] font-bold text-slate-400 bg-white px-1 border border-slate-100 rounded-full">LOG IN</span>
                    </div>
                  ) : (
                    <>
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-100" />
                        <circle 
                          cx="32" cy="32" r="28" 
                          stroke="currentColor" strokeWidth="4" fill="transparent" 
                          strokeDasharray={175} 
                          strokeDashoffset={175 - (175 * track.matchScore) / 100}
                          className={`${track.matchScore > 75 ? 'text-emerald-500' : track.matchScore > 40 ? 'text-yellow-500' : 'text-red-500'} transition-all duration-1000 ease-out`} 
                        />
                      </svg>
                      <span className="absolute text-sm font-bold text-slate-700">{track.matchScore}%</span>
                    </>
                  )}
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{track.description}</p>
            </div>

            {/* Gap Analysis / Skills List */}
            <div className="p-6 flex-1">
              <div className="space-y-4">
                {isGuest ? (
                   <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Skills Required</h4>
                    <div className="flex flex-wrap gap-2">
                      {[...track.acquiredSkills, ...track.missingSkills].slice(0, 6).map(skill => (
                        <span key={skill} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-50 text-slate-600 text-xs font-medium border border-slate-200">
                          {skill}
                        </span>
                      ))}
                      <span className="px-2 py-1 rounded-md bg-slate-50 text-slate-400 text-xs font-medium border border-slate-100">+ more</span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Qualification Gap</h4>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {track.acquiredSkills.slice(0, 3).map(skill => (
                        <span key={skill} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-medium border border-emerald-100">
                          <CheckCircle2 className="w-3 h-3" /> {skill}
                        </span>
                      ))}
                      {track.acquiredSkills.length > 3 && (
                        <span className="px-2 py-1 rounded-md bg-slate-50 text-slate-500 text-xs font-medium border border-slate-100">+{track.acquiredSkills.length - 3} more</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {track.missingSkills.map(skill => (
                        <span key={skill} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-red-50 text-red-700 text-xs font-medium border border-red-100">
                          <XCircle className="w-3 h-3" /> {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Suggested Learning Path */}
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Recommended Learning Path</h4>
                  <div className="space-y-3 relative">
                    <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-slate-100 rounded-full"></div>
                    {track.learningPath.map((step, idx) => (
                      <div key={idx} className="relative flex items-center gap-3 pl-2">
                        <div className="absolute left-0 w-3.5 h-3.5 bg-white border-2 border-blue-400 rounded-full z-10"></div>
                        <div className="flex-1 bg-slate-50 p-2 rounded-lg border border-slate-100 flex justify-between items-center hover:bg-white hover:shadow-sm transition-all cursor-pointer" onClick={() => onNotify(`Previewing module: ${step.step}`, 'info')}>
                           <div className="flex flex-col">
                             <span className="text-sm font-medium text-slate-700">{step.step}</span>
                             <span className="text-[10px] text-slate-400 uppercase">{step.type} • {step.duration}</span>
                           </div>
                           <ChevronRight className="w-4 h-4 text-slate-300" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100">
              <button 
                onClick={() => {
                  if (isGuest) {
                    onNotify('Please log in to start tracking this career path.', 'info');
                    onNavigate('login');
                  } else {
                    onNotify(`Started tracking path for ${track.role}`, 'success');
                    onNavigate('pathways');
                  }
                }}
                className={`w-full py-3 border font-semibold rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 ${
                  isGuest 
                    ? 'bg-blue-600 text-white border-transparent hover:bg-blue-700' 
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-blue-600 hover:text-white hover:border-transparent'
                }`}
              >
                {isGuest ? (
                  <>Log in to Start Track</>
                ) : (
                  <><Compass className="w-4 h-4" /> Start Career Track</>
                )}
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};