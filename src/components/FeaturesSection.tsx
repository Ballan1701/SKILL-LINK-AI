import React from 'react';
import { Brain, RefreshCw, Code2, Trophy, Shield, Zap } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI Matching Engine',
      description: 'Connects you with peers based on skills & availability.',
      color: 'blue'
    },
    {
      icon: RefreshCw,
      title: 'Skill Barter Credits System',
      description: 'Earn credits by teaching, spend them to learn.',
      color: 'teal'
    },
    {
      icon: Code2,
      title: 'In-App Collaborative Tools',
      description: 'Whiteboard, code editor, AI-powered notes.',
      color: 'purple'
    },
    {
      icon: Trophy,
      title: 'Gamified Progress Tracker',
      description: 'Earn badges & build a verified portfolio.',
      color: 'orange'
    },
    {
      icon: Shield,
      title: 'Verified College-Only Network',
      description: 'Safe, trusted, and focused community.',
      color: 'green'
    },
    {
      icon: Zap,
      title: 'Instant Matches',
      description: 'No waiting or "ghosted" requests.',
      color: 'red'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'bg-blue-100 text-blue-600 hover:bg-blue-200',
      teal: 'bg-teal-100 text-teal-600 hover:bg-teal-200',
      purple: 'bg-purple-100 text-purple-600 hover:bg-purple-200',
      orange: 'bg-orange-100 text-orange-600 hover:bg-orange-200',
      green: 'bg-green-100 text-green-600 hover:bg-green-200',
      red: 'bg-red-100 text-red-600 hover:bg-red-200'
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <section id="features" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Key Features
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need for successful peer-to-peer learning, built into one platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 group"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-all duration-300 ${getColorClasses(feature.color)}`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;