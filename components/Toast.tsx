import React, { useEffect } from 'react';
import { CheckCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'info';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-24 right-6 z-50 animate-in slide-in-from-right-10 fade-in duration-300">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border ${
        type === 'success' ? 'bg-white border-emerald-100' : 'bg-white border-blue-100'
      }`}>
        <div className={`p-1 rounded-full ${type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
          {type === 'success' ? <CheckCircle className="w-4 h-4" /> : <Info className="w-4 h-4" />}
        </div>
        <div>
          <h4 className={`text-sm font-semibold ${type === 'success' ? 'text-emerald-900' : 'text-blue-900'}`}>
            {type === 'success' ? 'Success' : 'Note'}
          </h4>
          <p className="text-xs text-slate-500">{message}</p>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 ml-2">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};