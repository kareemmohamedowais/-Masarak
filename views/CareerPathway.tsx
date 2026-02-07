import React from 'react';
import { CheckCircle2, Lock, ArrowDown } from 'lucide-react';
import { PathwayStep } from '../types';

interface CareerPathwayProps {
  onNotify: (msg: string, type: 'success' | 'info') => void;
}

const PATHWAY_STEPS: PathwayStep[] = [
  { id: '1', title: 'Web Fundamentals', status: 'completed', type: 'course', description: 'HTML, CSS, JavaScript Basics' },
  { id: '2', title: 'React Essentials', status: 'completed', type: 'course', description: 'Components, State, Props, Hooks' },
  { id: '3', title: 'Build Portfolio Site', status: 'completed', type: 'project', description: 'Personal branding website deployed' },
  { id: '4', title: 'Advanced Backend Logic', status: 'in-progress', type: 'course', description: 'Node.js, Express, MongoDB' },
  { id: '5', title: 'Full Stack Certification', status: 'locked', type: 'certification', description: 'Proctored Exam by TechBoard' },
  { id: '6', title: 'Junior Developer Role', status: 'locked', type: 'job', description: 'First employment milestone' }
];

export const CareerPathway: React.FC<CareerPathwayProps> = ({ onNotify }) => {
  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-3xl font-bold mb-2">Full Stack Engineer Pathway</h1>
            <p className="text-slate-300">Estimated Time: 6 Months • 4 Certificates • 3 Projects</p>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex-1 bg-slate-700 h-2 rounded-full">
                <div className="bg-emerald-500 h-2 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{ width: '50%' }}></div>
              </div>
              <span className="text-sm font-semibold text-emerald-400">50% Complete</span>
            </div>
          </div>
          {/* Decorative background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/4"></div>
        </div>

        {/* Timeline */}
        <div className="p-8 md:p-12 bg-slate-50">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-8 top-4 bottom-4 w-1 bg-slate-200 rounded-full"></div>

            <div className="space-y-12">
              {PATHWAY_STEPS.map((step) => (
                <div key={step.id} className="relative pl-20 md:pl-24 group">
                  {/* Status Icon Marker */}
                  <div className={`absolute left-0 w-12 h-12 md:w-16 md:h-16 rounded-full border-4 flex items-center justify-center z-10 bg-white transition-all duration-300 ${
                    step.status === 'completed' ? 'border-emerald-500 text-emerald-500 shadow-lg shadow-emerald-500/20' :
                    step.status === 'in-progress' ? 'border-blue-500 text-blue-500 shadow-lg shadow-blue-500/20 scale-110' :
                    'border-slate-300 text-slate-300 bg-slate-50'
                  }`}>
                    {step.status === 'completed' ? <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8" /> :
                     step.status === 'in-progress' ? <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse" /> :
                     <Lock className="w-5 h-5 md:w-6 md:h-6" />}
                  </div>

                  {/* Content Card */}
                  <div 
                    onClick={() => step.status !== 'locked' && onNotify(`Viewing details for: ${step.title}`, 'info')}
                    className={`bg-white p-5 rounded-2xl border transition-all duration-300 ${
                    step.status === 'in-progress' 
                      ? 'border-blue-200 shadow-md ring-1 ring-blue-100 cursor-pointer' 
                      : step.status === 'locked' ? 'border-slate-200' : 'border-slate-200 hover:border-slate-300 cursor-pointer'
                  }`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md mb-2 inline-block ${
                        step.type === 'course' ? 'bg-blue-50 text-blue-700' :
                        step.type === 'project' ? 'bg-purple-50 text-purple-700' :
                        step.type === 'job' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {step.type}
                      </span>
                      {step.status === 'in-progress' && (
                         <span className="text-xs font-semibold text-blue-600 animate-pulse">Current Step</span>
                      )}
                    </div>
                    <h3 className={`text-lg font-bold mb-1 ${step.status === 'locked' ? 'text-slate-400' : 'text-slate-900'}`}>
                      {step.title}
                    </h3>
                    <p className={`text-sm ${step.status === 'locked' ? 'text-slate-400' : 'text-slate-600'}`}>
                      {step.description}
                    </p>
                    
                    {step.status === 'in-progress' && (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onNotify("Module launched!", "success");
                        }}
                        className="mt-4 w-full py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                      >
                        Continue
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pl-20 md:pl-24 text-center">
               <div className="inline-flex items-center gap-2 text-slate-400 text-sm">
                 <ArrowDown className="w-4 h-4" />
                 More milestones added based on your progress
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};