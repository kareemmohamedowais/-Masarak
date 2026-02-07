import React, { useState } from 'react';
import { Search, Filter, Clock, Star, TrendingUp } from 'lucide-react';
import { Course } from '../types';

interface CourseCatalogProps {
  onNotify: (msg: string, type: 'success' | 'info') => void;
}

const MOCK_COURSES: Course[] = [
  {
    id: '1', title: 'Full Stack Web Development Bootcamp', provider: 'Udemy', duration: '48h',
    rating: 4.9, level: 'Beginner', category: 'Development', jobRelevance: 98, image: 'https://picsum.photos/300/200?random=11'
  },
  {
    id: '2', title: 'Data Science with Python', provider: 'Coursera', duration: '32h',
    rating: 4.7, level: 'Intermediate', category: 'Data Science', jobRelevance: 92, image: 'https://picsum.photos/300/200?random=12'
  },
  {
    id: '3', title: 'UX/UI Design Fundamentals', provider: 'Google', duration: '24h',
    rating: 4.8, level: 'Beginner', category: 'Design', jobRelevance: 85, image: 'https://picsum.photos/300/200?random=13'
  },
  {
    id: '4', title: 'AWS Solutions Architect Associate', provider: 'Amazon', duration: '50h',
    rating: 4.9, level: 'Advanced', category: 'Cloud', jobRelevance: 96, image: 'https://picsum.photos/300/200?random=14'
  },
  {
    id: '5', title: 'Agile Project Management', provider: 'Atlassian', duration: '12h',
    rating: 4.5, level: 'Intermediate', category: 'Business', jobRelevance: 78, image: 'https://picsum.photos/300/200?random=15'
  },
  {
    id: '6', title: 'Machine Learning A-Z', provider: 'Stanford', duration: '60h',
    rating: 4.8, level: 'Advanced', category: 'Data Science', jobRelevance: 94, image: 'https://picsum.photos/300/200?random=16'
  },
];

export const CourseCatalog: React.FC<CourseCatalogProps> = ({ onNotify }) => {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const categories = ['All', 'Development', 'Data Science', 'Design', 'Cloud', 'Business'];

  const filteredCourses = MOCK_COURSES.filter(course => {
    const matchesCategory = filter === 'All' || course.category === filter;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          course.provider.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleEnroll = (courseTitle: string) => {
    onNotify(`Enrolled in ${courseTitle}! Added to your dashboard.`, 'success');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header & Search */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Course Catalog</h1>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search for skills, topics, or certificates..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 font-medium">
            <Filter className="w-5 h-5" /> Filters
          </button>
        </div>
        
        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto mt-6 pb-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filter === cat 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.length === 0 ? (
          <div className="col-span-full text-center py-12 text-slate-500">
            No courses found matching your criteria.
          </div>
        ) : (
          filteredCourses.map(course => (
            <div 
              key={course.id} 
              onClick={() => handleEnroll(course.title)}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col cursor-pointer active:scale-[0.98]"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                  {course.rating}
                </div>
              </div>
              
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{course.category}</span>
                  <div className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md" title="Job Market Relevance">
                    <TrendingUp className="w-3 h-3" />
                    {course.jobRelevance}%
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">{course.title}</h3>
                <p className="text-sm text-slate-500 mb-4">{course.provider}</p>
                
                <div className="mt-auto flex items-center justify-between text-sm text-slate-600 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-slate-400" />
                    {course.duration}
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                    course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {course.level}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};