import React from 'react';
import { Rocket, ArrowRight } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Rocket className="h-16 w-16 text-white mx-auto mb-6" />
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
          🚀 Ready to Learn & Teach with Purpose?
        </h2>
        <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
          Join thousands of students already building their skills and teaching others. 
          Start your learning journey today — completely free.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button className="w-full sm:w-auto bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 flex items-center justify-center gap-2">
            🚀 Join the Beta — Limited Student Spots
          </button>
          <button className="w-full sm:w-auto bg-transparent text-white px-8 py-4 rounded-lg text-lg font-semibold border-2 border-white hover:bg-white hover:text-blue-600 transition-all flex items-center justify-center gap-2">
            Contact Us for Collaborations
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white/80 text-sm">
          <div>✨ Early access to new features</div>
          <div>🎯 Priority matching with top students</div>
          <div>🏆 Exclusive beta tester badge</div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;