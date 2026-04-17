import React from 'react';
import { Star, Users, Clock, Globe } from 'lucide-react';
import { Teacher } from '../types/Teacher';

interface TeacherCardProps {
  teacher: Teacher;
  onClick?: () => void;
  showMatchReasons?: string[];
}

const TeacherCard: React.FC<TeacherCardProps> = ({ teacher, onClick, showMatchReasons }) => {
  return (
    <div 
      className={`glass-card p-6 hover:scale-105 transition-all duration-300 ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-start space-x-4 mb-4">
        <img
          src={teacher.avatar}
          alt={teacher.name}
          className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
        />
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-1">{teacher.name}</h3>
          <p className="text-blue-300 text-sm mb-2">{teacher.teachingStyle}</p>
          <div className="flex items-center space-x-4 text-sm text-white/70">
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span>{teacher.rating}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{teacher.studentsHelped}</span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-white/80 text-sm mb-4 line-clamp-3">{teacher.description}</p>

      <div className="space-y-3">
        <div>
          <h4 className="text-white font-medium text-sm mb-2">Specialties</h4>
          <div className="flex flex-wrap gap-2">
            {teacher.specialties.slice(0, 3).map((specialty, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full border border-blue-400/30"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-medium text-sm mb-2">Subjects</h4>
          <div className="flex flex-wrap gap-2">
            {teacher.subjects.slice(0, 4).map((subject, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-400/30"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>

        {showMatchReasons && (
          <div>
            <h4 className="text-green-400 font-medium text-sm mb-2">Why This Match?</h4>
            <ul className="space-y-1">
              {showMatchReasons.slice(0, 3).map((reason, index) => (
                <li key={index} className="text-green-300 text-xs flex items-start">
                  <span className="w-1 h-1 bg-green-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-white/60">
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>{teacher.availability.join(', ')}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Globe className="h-3 w-3" />
            <span>{teacher.languages.join(', ')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherCard;