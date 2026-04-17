import React from 'react';
import { Check, X } from 'lucide-react';

const DifferentiatorSection: React.FC = () => {
  const differentiators = [
    'No Payments — Only Value Exchange',
    'Structured Peer Learning, Not Random Chats',
    'Reputation & Commitment Scores (Anti-Flake System)',
    'Instant Matches — No Waiting or "Ghosted" Requests',
    'Early Access Exclusives — Build your Teaching Portfolio'
  ];

  const competitors = [
    { feature: 'Free to use', skilllink: true, others: false },
    { feature: 'Peer-to-peer learning', skilllink: true, others: false },
    { feature: 'AI matching', skilllink: true, others: false },
    { feature: 'Built-in collaboration tools', skilllink: true, others: false },
    { feature: 'Student-focused community', skilllink: true, others: false }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Why SkillLink is Different
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're not just another learning platform. We're built specifically for students, by students.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            {differentiators.map((diff, index) => (
              <div key={index} className="flex items-center space-x-4 bg-white p-6 rounded-xl shadow-sm">
                <div className="bg-green-100 p-2 rounded-full">
                  <Check className="h-5 w-5 text-green-600" />
                </div>
                <span className="text-gray-900 font-medium">{diff}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">SkillLink vs Others</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 pb-4 border-b border-gray-200">
                <div className="font-semibold text-gray-900">Feature</div>
                <div className="font-semibold text-blue-600 text-center">SkillLink</div>
                <div className="font-semibold text-gray-600 text-center">Others</div>
              </div>
              {competitors.map((comp, index) => (
                <div key={index} className="grid grid-cols-3 gap-4 py-3">
                  <div className="text-gray-900">{comp.feature}</div>
                  <div className="flex justify-center">
                    {comp.skilllink ? (
                      <Check className="h-5 w-5 text-green-600" />
                    ) : (
                      <X className="h-5 w-5 text-red-500" />
                    )}
                  </div>
                  <div className="flex justify-center">
                    {comp.others ? (
                      <Check className="h-5 w-5 text-green-600" />
                    ) : (
                      <X className="h-5 w-5 text-red-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DifferentiatorSection;