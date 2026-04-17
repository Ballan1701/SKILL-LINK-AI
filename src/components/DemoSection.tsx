import React from 'react';
import { Play, MousePointer, Zap } from 'lucide-react';

const DemoSection: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
          Not ready to join yet? 
        </h2>
        <p className="text-xl text-gray-600 mb-12">
          Experience a Live Demo Walkthrough — No Signup Needed.
        </p>

        <div className="bg-white p-8 rounded-2xl shadow-xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MousePointer className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Interactive Tour</h3>
              <p className="text-gray-600 text-sm">Click through our actual interface</p>
            </div>
            <div className="text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Live Features</h3>
              <p className="text-gray-600 text-sm">See AI matching in action</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Instant Access</h3>
              <p className="text-gray-600 text-sm">No registration required</p>
            </div>
          </div>

          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105">
            ➡️ Try Demo Experience Now
          </button>
        </div>

        <p className="text-sm text-gray-500">
          Demo includes: AI matching simulation, collaboration tools preview, and portfolio builder walkthrough
        </p>
      </div>
    </section>
  );
};

export default DemoSection;