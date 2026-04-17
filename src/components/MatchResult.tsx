import React from 'react';
import { X, Star, Users, Clock, Globe, MessageCircle, Calendar } from 'lucide-react';
import { Teacher } from '../types/Teacher';

interface MatchResultProps {
  isOpen: boolean;
  onClose: () => void;
  teacher: Teacher;
  matchReasons: string[];
  matchScore: number;
}

const MatchResult: React.FC<MatchResultProps> = ({ 
  isOpen, 
  onClose, 
  teacher, 
  matchReasons, 
  matchScore 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-white/20">
          <div>
            <h2 className="text-2xl font-bold text-white">Perfect Match Found!</h2>
            <p className="text-green-400 font-medium">{Math.round(matchScore)}% compatibility</p>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Teacher Profile */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-start space-x-6">
                <img
                  src={teacher.avatar}
                  alt={teacher.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white/20"
                />
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-white mb-2">{teacher.name}</h3>
                  <p className="text-blue-300 text-lg mb-3">{teacher.teachingStyle}</p>
                  <p className="text-white/70 mb-4">{teacher.experience}</p>
                  
                  <div className="flex items-center space-x-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <Star className="h-5 w-5 text-yellow-400 fill-current" />
                      <span className="text-white font-medium">{teacher.rating}</span>
                      <span className="text-white/60">rating</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-blue-400" />
                      <span className="text-white font-medium">{teacher.studentsHelped}</span>
                      <span className="text-white/60">students helped</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold text-lg mb-3">About {teacher.name.split(' ')[0]}</h4>
                <p className="text-white/80 leading-relaxed mb-4">{teacher.description}</p>
                <div className="glass-card p-4 bg-blue-500/10 border-blue-400/30">
                  <h5 className="text-blue-300 font-medium mb-2">Teaching Approach</h5>
                  <p className="text-white/80 text-sm">{teacher.approach}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-white font-semibold mb-3">Specialties</h4>
                  <div className="flex flex-wrap gap-2">
                    {teacher.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded-full border border-blue-400/30"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-white font-semibold mb-3">Subjects</h4>
                  <div className="flex flex-wrap gap-2">
                    {teacher.subjects.map((subject, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-purple-500/20 text-purple-300 text-sm rounded-full border border-purple-400/30"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="glass-card p-4 bg-white/5">
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="h-4 w-4 text-green-400" />
                    <span className="text-white font-medium text-sm">Availability</span>
                  </div>
                  <p className="text-white/70 text-sm">{teacher.availability.join(', ')}</p>
                </div>

                <div className="glass-card p-4 bg-white/5">
                  <div className="flex items-center space-x-2 mb-2">
                    <Globe className="h-4 w-4 text-blue-400" />
                    <span className="text-white font-medium text-sm">Languages</span>
                  </div>
                  <p className="text-white/70 text-sm">{teacher.languages.join(', ')}</p>
                </div>

                <div className="glass-card p-4 bg-white/5">
                  <div className="flex items-center space-x-2 mb-2">
                    <Users className="h-4 w-4 text-purple-400" />
                    <span className="text-white font-medium text-sm">Skill Levels</span>
                  </div>
                  <p className="text-white/70 text-sm">{teacher.skillLevels.join(', ')}</p>
                </div>
              </div>
            </div>

            {/* Match Details & Actions */}
            <div className="space-y-6">
              <div className="glass-card p-6 bg-green-500/10 border-green-400/30">
                <h4 className="text-green-400 font-semibold text-lg mb-4">Why This Perfect Match?</h4>
                <ul className="space-y-3">
                  {matchReasons.map((reason, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-white/80 text-sm">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <button className="w-full glass-button bg-blue-500/20 text-blue-300 border-blue-400/30 hover:bg-blue-500/30 flex items-center justify-center space-x-2 py-4">
                  <MessageCircle className="h-5 w-5" />
                  <span>Start Learning Session</span>
                </button>

                <button className="w-full glass-button bg-purple-500/20 text-purple-300 border-purple-400/30 hover:bg-purple-500/30 flex items-center justify-center space-x-2 py-3">
                  <Calendar className="h-5 w-5" />
                  <span>Schedule Session</span>
                </button>

                <button className="w-full glass-button bg-white/10 text-white border-white/30 hover:bg-white/20 py-3">
                  View Full Profile
                </button>
              </div>

              <div className="glass-card p-4 bg-white/5">
                <h5 className="text-white font-medium mb-2">Personality Traits</h5>
                <div className="flex flex-wrap gap-2">
                  {teacher.personalityTraits.map((trait, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-orange-500/20 text-orange-300 text-xs rounded-full border border-orange-400/30"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchResult;