import React, { useState } from 'react';
import { User, Mail, MapPin, Briefcase, Github, Linkedin, Save, Camera } from 'lucide-react';

interface ProfileProps {
  onNotify: (msg: string, type: 'success' | 'info') => void;
}

export const Profile: React.FC<ProfileProps> = ({ onNotify }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Alex Chen',
    role: 'Student',
    location: 'San Francisco, CA',
    bio: 'Passionate learner looking to break into the tech industry. Currently focusing on full-stack development with React and Node.js.',
    email: 'alex.chen@example.com',
    github: 'github.com/alexchen',
    linkedin: 'linkedin.com/in/alexchen'
  });

  const handleSave = () => {
    setIsEditing(false);
    onNotify('Profile updated successfully!', 'success');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Cover Image */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
          <button className="absolute bottom-4 right-4 p-2 bg-black/20 text-white rounded-full hover:bg-black/40 transition-colors backdrop-blur-sm">
            <Camera className="w-4 h-4" />
          </button>
        </div>

        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="relative">
              <img 
                src="https://picsum.photos/150/150" 
                alt="Profile" 
                className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover"
              />
              <button className="absolute bottom-0 right-0 p-1.5 bg-white border border-slate-200 rounded-full text-slate-600 hover:text-blue-600 shadow-sm">
                <Camera className="w-3 h-3" />
              </button>
            </div>
            <button 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className={`px-6 py-2 rounded-xl font-medium transition-all ${
                isEditing 
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-600/20' 
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isEditing ? (
                <span className="flex items-center gap-2"><Save className="w-4 h-4" /> Save Changes</span>
              ) : 'Edit Profile'}
            </button>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Full Name</label>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <h2 className="text-xl font-bold text-slate-900">{formData.name}</h2>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Current Role</label>
                   {isEditing ? (
                    <input 
                      type="text" 
                      value={formData.role}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <div className="flex items-center gap-2 text-slate-700">
                      <Briefcase className="w-4 h-4 text-slate-400" />
                      {formData.role}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Location</label>
                   {isEditing ? (
                    <input 
                      type="text" 
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <div className="flex items-center gap-2 text-slate-700">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      {formData.location}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Email</label>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-4 h-4 text-slate-400" />
                    {formData.email}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">About Me</label>
               {isEditing ? (
                <textarea 
                  rows={4}
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                  {formData.bio}
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100">
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-3">Social Links</label>
              <div className="flex flex-col sm:flex-row gap-4">
                 <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-lg border border-slate-100 text-slate-700 flex-1">
                   <Github className="w-5 h-5 text-slate-800" />
                   {isEditing ? (
                     <input 
                        value={formData.github}
                        onChange={(e) => setFormData({...formData, github: e.target.value})}
                        className="bg-transparent border-none focus:outline-none w-full text-sm"
                     />
                   ) : <span className="text-sm font-medium">{formData.github}</span>}
                 </div>
                 <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg border border-blue-100 text-blue-700 flex-1">
                   <Linkedin className="w-5 h-5" />
                   {isEditing ? (
                     <input 
                        value={formData.linkedin}
                        onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
                        className="bg-transparent border-none focus:outline-none w-full text-sm"
                     />
                   ) : <span className="text-sm font-medium">{formData.linkedin}</span>}
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};