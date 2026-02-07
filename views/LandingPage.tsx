import React from 'react';
import { ArrowRight, CheckCircle, TrendingUp, Users, Award, BookOpen, Briefcase, Laptop, Megaphone, MoreHorizontal, PlayCircle } from 'lucide-react';
import { UserRole } from '../types';

interface LandingPageProps {
  onGetStarted: (role: UserRole) => void;
  onNavigate: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onNavigate }) => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-10 pb-12 lg:pt-20 lg:pb-16">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-blue-100/50 to-transparent rounded-[100%] blur-3xl opacity-60"></div>
        </div>
        
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium border border-blue-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            New: AI Career Coach Beta
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900">
            Bridge the gap from <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
              Education to Employment
            </span>
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Our platform connects your learning journey directly to market demands. 
            Get personalized skill assessments, AI-driven course recommendations, and direct matches with top employers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button 
              onClick={() => onGetStarted('student')}
              className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              I'm a Job Seeker <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => onGetStarted('employer')}
              className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold text-lg hover:bg-slate-50 hover:border-slate-300 shadow-sm transition-all hover:-translate-y-1"
            >
              I'm an Employer
            </button>
          </div>
        </div>
      </section>

      {/* Quick Access Section (Matching Screenshot) */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Training Courses Card */}
          <div 
            onClick={() => onNavigate('courses')}
            className="group relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-200 cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="relative z-10 flex flex-col items-center text-center">
               <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                  <PlayCircle className="w-8 h-8 text-white" />
               </div>
               <h3 className="text-2xl font-bold mb-1">Training Courses</h3>
               <p className="text-blue-100 font-medium">Develop your skills</p>
            </div>
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
          </div>

          {/* Jobs Card */}
          <div 
            onClick={() => onNavigate('jobs')}
            className="group relative overflow-hidden bg-gradient-to-br from-orange-400 to-orange-500 rounded-3xl p-8 text-white shadow-xl shadow-orange-200 cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="relative z-10 flex flex-col items-center text-center">
               <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                  <Briefcase className="w-8 h-8 text-white" />
               </div>
               <h3 className="text-2xl font-bold mb-1">Available Jobs</h3>
               <p className="text-orange-50 font-medium">Search for work</p>
            </div>
             {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
          </div>
        </div>

        {/* Suggested Courses (Matching Screenshot) */}
        <div className="mt-16">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Suggested courses for you</h2>
            <button className="text-slate-400 hover:text-blue-600 transition-colors">
              <MoreHorizontal className="w-6 h-6" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Programming Basics Card */}
            <div 
              onClick={() => onNavigate('courses')}
              className="flex p-4 bg-slate-800 rounded-2xl cursor-pointer hover:shadow-lg transition-all group"
            >
              <div className="w-24 h-24 bg-slate-700/50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-slate-700 transition-colors">
                 <Laptop className="w-10 h-10 text-blue-400" />
              </div>
              <div className="ml-5 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-white mb-2">Programming Basics</h3>
                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span className="bg-slate-700 px-2 py-1 rounded text-xs">12 hrs</span>
                  <span>50 Lessons</span>
                </div>
              </div>
            </div>

            {/* Digital Marketing Card */}
            <div 
              onClick={() => onNavigate('courses')}
              className="flex p-4 bg-orange-50 rounded-2xl cursor-pointer hover:shadow-lg hover:bg-orange-100 transition-all group"
            >
              <div className="w-24 h-24 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-white/50 transition-colors">
                 <Megaphone className="w-10 h-10 text-orange-500" />
              </div>
              <div className="ml-5 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Digital Marketing Skills</h3>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                   <span className="bg-white px-2 py-1 rounded text-xs border border-orange-100 text-orange-600">8 hrs</span>
                   <span>32 Lessons</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto pt-8">
        {[
          { label: 'Active Learners', value: '15k+', icon: Users },
          { label: 'Partner Companies', value: '500+', icon: TrendingUp },
          { label: 'Courses Listed', value: '2.5k', icon: Award },
          { label: 'Job Placements', value: '92%', icon: CheckCircle },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center hover:shadow-md transition-shadow">
            <div className="mx-auto w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
              <stat.icon className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-sm text-slate-500">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Why choose Masarak?</h2>
          <p className="text-slate-500 mt-2">Everything you need to advance your career in one place.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Smart Skill Assessment",
              desc: "Interactive quizzes and project-based assessments that validate your capabilities to employers.",
              image: "https://picsum.photos/400/250?random=1"
            },
            {
              title: "AI Career Pathways",
              desc: "Dynamic visualization of your journey from current skills to your dream job title.",
              image: "https://picsum.photos/400/250?random=2"
            },
            {
              title: "Verified Credentials",
              desc: "Earn digital badges and certificates that automatically update your candidate profile.",
              image: "https://picsum.photos/400/250?random=3"
            }
          ].map((feature, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-200 transition-all hover:shadow-lg">
              <div className="h-48 overflow-hidden">
                <img src={feature.image} alt={feature.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};