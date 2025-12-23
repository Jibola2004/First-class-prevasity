 import React from 'react';
import { FaGraduationCap, FaTrophy } from 'react-icons/fa';

interface StudentProps {
  student: {
    name: string;
    total: number;
    scores: {
      [subject: string]: number | undefined;
    };
  };
}

const StudentCard: React.FC<StudentProps> = ({ student }) => {
  return (
    <div className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 overflow-hidden hover:-translate-y-2">
      {/* Top Section: Photo & Total Score */}
      <div className="bg-linear-to-br from-blue-600 to-blue-800 p-6 text-center relative overflow-hidden">
        {/* Decorative Background Icon */}
        <FaGraduationCap className="absolute -right-2 -top-2 text-white/10 text-7xl rotate-12 group-hover:scale-110 transition-transform duration-500" />

        <div className="flex justify-center mb-4 relative z-10">
          <div className="relative">
            {/* Image with Zoom Effect */}
            <div className="w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden bg-slate-200">
              <img 
                src="src/assets/student01.jpg" 
                alt={student.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            {/* Trophy Badge */}
            <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-slate-900 rounded-full p-2 shadow-lg border-2 border-white">
              <FaTrophy className="text-[10px]" />
            </div>
          </div>
        </div>

        <span className="text-blue-100 text-[10px] font-black uppercase tracking-[0.2em] relative z-10">
          Total Score
        </span>
        <p className="text-4xl font-black text-white mt-1 tracking-tight relative z-10 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">
          {student.total}
        </p>
      </div>

      {/* Bottom Section: Name & Details */}
      <div className="p-6">
        <h3 className="font-bold text-slate-800 text-lg mb-4 text-center group-hover:text-blue-600 transition-colors">
          {student.name}
        </h3>
        
        <div className="space-y-2 bg-slate-50 rounded-2xl p-4">
          {Object.entries(student.scores).map(([subject, score]) => (
            <div 
              key={subject} 
              className="flex justify-between items-center py-2 border-b border-slate-200 last:border-0"
            >
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{subject}</span>
              <span className="text-sm font-black text-slate-700">{score}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentCard;