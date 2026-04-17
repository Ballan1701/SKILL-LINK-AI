import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { UserRequirements } from '../types/UserRequirements';

interface RequirementsFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (requirements: UserRequirements) => void;
}

const RequirementsForm: React.FC<RequirementsFormProps> = ({ isOpen, onClose, onSubmit }) => {
  const [step, setStep] = useState(1);
  const [requirements, setRequirements] = useState<UserRequirements>({
    learningGoals: [],
    preferredSubjects: [],
    learningStyle: '',
    skillLevel: '',
    timeAvailability: [],
    specificNeeds: '',
    preferredLanguage: 'English',
    sessionDuration: '',
    learningPace: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(requirements);
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-white/20">
          <h2 className="text-2xl font-bold text-white">Find Your Perfect AI Teacher</h2>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-3">What are your learning goals? (Select all that apply)</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Career Advancement', 'Personal Interest', 'Academic Support', 'Skill Building', 'Certification Prep', 'Creative Expression'].map((goal) => (
                    <label key={goal} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={requirements.learningGoals.includes(goal)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setRequirements(prev => ({ ...prev, learningGoals: [...prev.learningGoals, goal] }));
                          } else {
                            setRequirements(prev => ({ ...prev, learningGoals: prev.learningGoals.filter(g => g !== goal) }));
                          }
                        }}
                        className="rounded border-white/30 bg-white/10 text-blue-500 focus:ring-blue-500"
                      />
                      <span className="text-white/80">{goal}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-3">What subjects interest you most?</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Programming', 'Design', 'Business', 'Mathematics', 'Languages', 'Science', 'Music', 'Writing', 'Marketing', 'Leadership'].map((subject) => (
                    <label key={subject} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={requirements.preferredSubjects.includes(subject)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setRequirements(prev => ({ ...prev, preferredSubjects: [...prev.preferredSubjects, subject] }));
                          } else {
                            setRequirements(prev => ({ ...prev, preferredSubjects: prev.preferredSubjects.filter(s => s !== subject) }));
                          }
                        }}
                        className="rounded border-white/30 bg-white/10 text-blue-500 focus:ring-blue-500"
                      />
                      <span className="text-white/80">{subject}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-3">What's your learning style?</label>
                <div className="space-y-2">
                  {['Visual', 'Auditory', 'Kinesthetic', 'Reading/Writing'].map((style) => (
                    <label key={style} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="learningStyle"
                        value={style}
                        checked={requirements.learningStyle === style}
                        onChange={(e) => setRequirements(prev => ({ ...prev, learningStyle: e.target.value }))}
                        className="border-white/30 bg-white/10 text-blue-500 focus:ring-blue-500"
                      />
                      <span className="text-white/80">{style}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-3">What's your current skill level?</label>
                <div className="space-y-2">
                  {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                    <label key={level} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="skillLevel"
                        value={level}
                        checked={requirements.skillLevel === level}
                        onChange={(e) => setRequirements(prev => ({ ...prev, skillLevel: e.target.value }))}
                        className="border-white/30 bg-white/10 text-blue-500 focus:ring-blue-500"
                      />
                      <span className="text-white/80">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-3">When are you available? (Select all that apply)</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Morning', 'Afternoon', 'Evening'].map((time) => (
                    <label key={time} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={requirements.timeAvailability.includes(time)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setRequirements(prev => ({ ...prev, timeAvailability: [...prev.timeAvailability, time] }));
                          } else {
                            setRequirements(prev => ({ ...prev, timeAvailability: prev.timeAvailability.filter(t => t !== time) }));
                          }
                        }}
                        className="rounded border-white/30 bg-white/10 text-blue-500 focus:ring-blue-500"
                      />
                      <span className="text-white/80">{time}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-3">Preferred session duration</label>
                <select
                  value={requirements.sessionDuration}
                  onChange={(e) => setRequirements(prev => ({ ...prev, sessionDuration: e.target.value }))}
                  className="w-full p-3 glass-input"
                >
                  <option value="">Select duration</option>
                  <option value="Short (30-45 min)">Short (30-45 min)</option>
                  <option value="Medium (60 min)">Medium (60 min)</option>
                  <option value="Long (90+ min)">Long (90+ min)</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-medium mb-3">Learning pace preference</label>
                <select
                  value={requirements.learningPace}
                  onChange={(e) => setRequirements(prev => ({ ...prev, learningPace: e.target.value }))}
                  className="w-full p-3 glass-input"
                >
                  <option value="">Select pace</option>
                  <option value="Slow and steady">Slow and steady</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Fast-paced">Fast-paced</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-medium mb-3">Preferred language</label>
                <select
                  value={requirements.preferredLanguage}
                  onChange={(e) => setRequirements(prev => ({ ...prev, preferredLanguage: e.target.value }))}
                  className="w-full p-3 glass-input"
                >
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="Mandarin">Mandarin</option>
                  <option value="Korean">Korean</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-medium mb-3">Any specific needs or accommodations?</label>
                <textarea
                  value={requirements.specificNeeds}
                  onChange={(e) => setRequirements(prev => ({ ...prev, specificNeeds: e.target.value }))}
                  placeholder="Tell us about any specific learning needs, accessibility requirements, or other preferences..."
                  className="w-full p-3 glass-input h-24 resize-none"
                />
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button
                type="button"
                onClick={prevStep}
                className="glass-button bg-white/10 text-white border-white/30 hover:bg-white/20"
              >
                Previous
              </button>
            )}
            
            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                disabled={
                  (step === 1 && (requirements.learningGoals.length === 0 || requirements.preferredSubjects.length === 0)) ||
                  (step === 2 && (!requirements.learningStyle || !requirements.skillLevel || requirements.timeAvailability.length === 0))
                }
                className="glass-button bg-blue-500/20 text-blue-300 border-blue-400/30 hover:bg-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed ml-auto flex items-center space-x-2"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!requirements.sessionDuration || !requirements.learningPace}
                className="glass-button bg-green-500/20 text-green-300 border-green-400/30 hover:bg-green-500/30 disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
              >
                Find My Perfect Match
              </button>
            )}
          </div>

          <div className="flex justify-center mt-4">
            <div className="flex space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${i === step ? 'bg-blue-400' : 'bg-white/30'}`}
                />
              ))}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequirementsForm;