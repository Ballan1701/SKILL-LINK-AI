import React from 'react';
import { Brain, RefreshCw, Users } from 'lucide-react';

const SolutionSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            🎯 SkillLink — A Student-to-Student Skill Exchange Network
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            SkillLink connects you with peers who want to learn from you, and vice versa. 
            Using AI, we match students based on their learning goals, skills, and schedules — 
            enabling skill barter with no payments, just mutual growth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Brain className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">AI-Powered Matching</h3>
                <p className="text-gray-600">
                  Our intelligent system matches you with the perfect learning partner based on skills, 
                  goals, availability, and learning style.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-teal-100 p-3 rounded-lg">
                <RefreshCw className="h-8 w-8 text-teal-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Skill Barter System</h3>
                <p className="text-gray-600">
                  Teach what you know to earn credits, then use those credits to learn from others. 
                  No money involved, just pure value exchange.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Structured Learning</h3>
                <p className="text-gray-600">
                  Built-in collaboration tools, progress tracking, and reputation systems ensure 
                  quality learning experiences for everyone.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-purple-700 p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-6">Ready to Start Learning?</h3>
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Connect with verified students</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Learn and teach simultaneously</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Build your teaching portfolio</span>
              </div>
            </div>
            <button className="w-full bg-white text-blue-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              🚀 Find My Learning Match Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;