import React from 'react';
import { Play, Check, Shield, Users, School } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Learn. Teach. Grow —
            <span className="text-blue-600 block mt-2">Peer-to-Peer, No Money Needed</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            SkillLink is an AI-powered student skill exchange platform where you can teach what you know, 
            learn what you need, and build your network — with no subscriptions, just mutual learning.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              🚀 Get Matched Instantly — Start Free
            </button>
            <button className="w-full sm:w-auto bg-white text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold border border-gray-300 hover:border-gray-400 transition-all flex items-center justify-center gap-2">
              <Play className="h-5 w-5" />
              Watch 60-sec Demo Preview
            </button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-500" />
              <span>Trusted by 500+ Students</span>
            </div>
            <div className="flex items-center gap-2">
              <School className="h-4 w-4 text-blue-500" />
              <span>Backed by College Incubators</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-purple-500" />
              <span>Privacy-First, Verified Network</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;