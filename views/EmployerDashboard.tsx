import React from 'react';
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, FileText, TrendingUp, UserCheck } from 'lucide-react';

interface EmployerDashboardProps {
  onNotify: (msg: string, type: 'success' | 'info') => void;
}

const CANDIDATE_DATA = [
  { name: 'Jan', applicants: 45, hires: 2 },
  { name: 'Feb', applicants: 52, hires: 3 },
  { name: 'Mar', applicants: 38, hires: 1 },
  { name: 'Apr', applicants: 65, hires: 5 },
  { name: 'May', applicants: 48, hires: 3 },
  { name: 'Jun', applicants: 72, hires: 6 },
];

const RECENT_CANDIDATES = [
  { id: 1, name: 'Alex Chen', role: 'Full Stack Dev', match: 92, skills: ['React', 'Node.js'], status: 'New' },
  { id: 2, name: 'Sarah Jones', role: 'UX Designer', match: 88, skills: ['Figma', 'User Research'], status: 'Reviewing' },
  { id: 3, name: 'Mike Ross', role: 'Frontend Dev', match: 75, skills: ['Vue', 'CSS'], status: 'Interview' },
];

export const EmployerDashboard: React.FC<EmployerDashboardProps> = ({ onNotify }) => {
  const handlePostJob = () => {
    const jobTitle = prompt("Enter job title for the new post:");
    if (jobTitle) {
      onNotify(`Job "${jobTitle}" posted successfully! AI matching started.`, 'success');
    }
  };

  const handleContact = (name: string) => {
    onNotify(`Interview invitation sent to ${name}.`, 'success');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Employer Dashboard</h1>
          <p className="text-slate-500">Manage your job postings and talent pipeline.</p>
        </div>
        <button 
          onClick={handlePostJob}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all hover:-translate-y-0.5"
        >
          + Post New Job
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Applicants', value: '1,248', change: '+12%', icon: Users },
          { label: 'Active Jobs', value: '8', change: '0%', icon: FileText },
          { label: 'Interviews', value: '24', change: '+5%', icon: UserCheck },
          { label: 'Time to Hire', value: '18d', change: '-2d', icon: TrendingUp },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <stat.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                stat.change.startsWith('+') ? 'bg-green-50 text-green-700' : 
                stat.change.startsWith('-') ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
            <p className="text-sm text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
             <h3 className="font-bold text-slate-900">Hiring Trends</h3>
             <select className="bg-slate-50 border border-slate-200 rounded-lg text-sm px-3 py-1 outline-none">
               <option>Last 6 Months</option>
             </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={CANDIDATE_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="applicants" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff'}} />
                <Line type="monotone" dataKey="hires" stroke="#10b981" strokeWidth={3} dot={{r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Applicants */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <h3 className="font-bold text-slate-900 mb-6">Top Candidates (AI Matched)</h3>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2">
            {RECENT_CANDIDATES.map(c => (
              <div key={c.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 font-bold">
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 text-sm">{c.name}</h4>
                      <p className="text-xs text-slate-500">{c.role}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-1 rounded-lg">
                    {c.match}% Match
                  </span>
                </div>
                <div className="flex gap-2 mb-3 mt-2">
                  {c.skills.map(s => (
                    <span key={s} className="text-[10px] px-1.5 py-0.5 bg-white border border-slate-200 text-slate-600 rounded">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => onNotify(`Viewing profile of ${c.name}`, 'info')}
                    className="flex-1 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    View Profile
                  </button>
                  <button 
                    onClick={() => handleContact(c.name)}
                    className="flex-1 py-1.5 bg-blue-600 rounded-lg text-xs font-medium text-white hover:bg-blue-700"
                  >
                    Contact
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm text-blue-600 font-medium border border-dashed border-blue-200 rounded-xl hover:bg-blue-50 transition-colors">
            View All Candidates
          </button>
        </div>
      </div>
    </div>
  );
};