import React, { useState } from 'react';
import { Play, Check, Shield, Users, School, ArrowRight, Sparkles } from 'lucide-react';
import TeacherCard from '../components/TeacherCard';
import RequirementsForm from '../components/RequirementsForm';
import MatchResult from '../components/MatchResult';
import { teachers } from '../data/teachers';
import { findBestMatch } from '../utils/teacherMatcher';
import { UserRequirements } from '../types/UserRequirements';

const HomePage: React.FC = () => {
  const [showRequirementsForm, setShowRequirementsForm] = useState(false);
  const [showMatchResult, setShowMatchResult] = useState(false);
  const [matchedTeacher, setMatchedTeacher] = useState<any>(null);

  const handleFindMatch = () => {
    setShowRequirementsForm(true);
  };

  const handleRequirementsSubmit = (requirements: UserRequirements) => {
    const match = findBestMatch(requirements);
    setMatchedTeacher(match);
    setShowRequirementsForm(false);
    setShowMatchResult(true);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="glass-card px-4 py-2 bg-blue-500/20 border-blue-400/30">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-4 w-4 text-blue-300" />
                  <span className="text-blue-300 text-sm font-medium">AI-Powered Learning</span>
                </div>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Learn. Teach. Grow —
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 block mt-2">
                Peer-to-Peer, No Money Needed
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
              SkillLink AI is an intelligent student skill exchange platform where you can teach what you know, 
              learn what you need, and build your network — with AI-powered matching and no subscriptions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button 
                onClick={handleFindMatch}
                className="w-full sm:w-auto glass-button bg-blue-500/20 text-blue-300 border-blue-400/30 hover:bg-blue-500/30 px-8 py-4 text-lg font-semibold flex items-center justify-center gap-2 group"
              >
                🚀 Get Matched Instantly — Start Free
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto glass-button bg-white/10 text-white border-white/30 hover:bg-white/20 px-8 py-4 text-lg font-semibold flex items-center justify-center gap-2">
                <Play className="h-5 w-5" />
                Watch 60-sec Demo Preview
              </button>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-400" />
                <span>Trusted by 500+ Students</span>
              </div>
              <div className="flex items-center gap-2">
                <School className="h-4 w-4 text-blue-400" />
                <span>Backed by College Incubators</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-purple-400" />
                <span>Privacy-First, Verified Network</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Teachers Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Meet Our AI Teachers
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Each AI teacher is specialized in different subjects and teaching styles. 
              Our matching algorithm finds the perfect fit for your learning needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teachers.slice(0, 6).map((teacher) => (
              <TeacherCard key={teacher.id} teacher={teacher} />
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={handleFindMatch}
              className="glass-button bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white border-blue-400/30 hover:from-blue-500/30 hover:to-purple-500/30 px-8 py-4 text-lg font-semibold"
            >
              🎯 Find My Perfect AI Teacher Match
            </button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="glass-card p-6 text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">500+</div>
              <div className="text-white/70">Active Students</div>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">50+</div>
              <div className="text-white/70">Subject Areas</div>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">98%</div>
              <div className="text-white/70">Match Success Rate</div>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-3xl font-bold text-orange-400 mb-2">24/7</div>
              <div className="text-white/70">AI Availability</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-12 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-400/30">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              🚀 Ready to Learn & Teach with AI?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of students already building their skills with AI teachers. 
              Start your personalized learning journey today — completely free.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={handleFindMatch}
                className="w-full sm:w-auto glass-button bg-blue-500/20 text-blue-300 border-blue-400/30 hover:bg-blue-500/30 px-8 py-4 text-lg font-semibold"
              >
                🚀 Find My AI Teacher Match
              </button>
              <button className="w-full sm:w-auto glass-button bg-white/10 text-white border-white/30 hover:bg-white/20 px-8 py-4 text-lg font-semibold">
                Contact Us for Collaborations
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Forms and Modals */}
      <RequirementsForm
        isOpen={showRequirementsForm}
        onClose={() => setShowRequirementsForm(false)}
        onSubmit={handleRequirementsSubmit}
      />

      {matchedTeacher && (
        <MatchResult
          isOpen={showMatchResult}
          onClose={() => setShowMatchResult(false)}
          teacher={matchedTeacher.teacher}
          matchReasons={matchedTeacher.reasons}
          matchScore={matchedTeacher.score}
        />
      )}
    </div>
  );
};

export default HomePage;