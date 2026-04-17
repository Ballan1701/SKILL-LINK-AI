import React from 'react';
import { Play } from 'lucide-react';

const ExplainerSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          See SkillLink in Action
        </h2>
        
        <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
          <div className="aspect-video bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
            <button className="bg-white/20 backdrop-blur-sm rounded-full p-6 hover:bg-white/30 transition-all transform hover:scale-110 group">
              <Play className="h-12 w-12 text-white ml-1 group-hover:text-blue-200" />
            </button>
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center pb-8">
            <p className="text-white text-lg font-medium">60-Second Demo: AI Matching & Live Collaboration</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
          <div className="bg-blue-50 p-4 rounded-lg">
            <span className="font-semibold text-blue-800">Step 1:</span> AI matches you with perfect peers
          </div>
          <div className="bg-teal-50 p-4 rounded-lg">
            <span className="font-semibold text-teal-800">Step 2:</span> Collaborate with built-in tools
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <span className="font-semibold text-orange-800">Step 3:</span> Build your teaching portfolio
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExplainerSection;