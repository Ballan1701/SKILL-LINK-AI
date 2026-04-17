import React from 'react';
import { DollarSign, Users, BookOpen } from 'lucide-react';

const ProblemSection: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            📌 Learning New Skills is Expensive. Teaching is Undervalued.
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Students want to learn coding, design, or public speaking, but formal courses are costly and impersonal. 
            Meanwhile, students with skills rarely get structured ways to teach or gain recognition. 
            Existing platforms are either too commercial or not built for real peer collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <DollarSign className="h-12 w-12 text-red-500 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Expensive Courses</h3>
            <p className="text-gray-600">
              Online courses cost hundreds of dollars and lack personalized guidance from real peers.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Users className="h-12 w-12 text-orange-500 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Impersonal Learning</h3>
            <p className="text-gray-600">
              Traditional platforms treat students as customers, not as a community of learners.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <BookOpen className="h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Undervalued Teaching</h3>
            <p className="text-gray-600">
              Students with skills have no structured way to teach and build their reputation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;