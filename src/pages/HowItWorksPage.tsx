import React from 'react';
import { MessageSquare, Users, Code2, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';

const HowItWorksPage: React.FC = () => {
  const steps = [
    {
      number: 1,
      icon: MessageSquare,
      title: 'Tell us what you want to Learn & Teach',
      description: 'Share your skills, learning goals, preferred subjects, and learning style. Our AI analyzes your profile to understand your unique needs.',
      details: [
        'Complete a comprehensive learning assessment',
        'Specify your teaching expertise and interests',
        'Set your availability and preferences',
        'Define your learning goals and timeline'
      ],
      color: 'blue'
    },
    {
      number: 2,
      icon: Users,
      title: 'Get AI-Matched with Perfect Teachers',
      description: 'Our advanced AI matching engine connects you with the ideal AI teacher based on compatibility, teaching style, and subject expertise.',
      details: [
        'AI analyzes thousands of compatibility factors',
        'Instant matching with specialized AI teachers',
        'Personalized teacher recommendations',
        'Continuous matching optimization'
      ],
      color: 'teal'
    },
    {
      number: 3,
      icon: Code2,
      title: 'Learn with AI-Powered Tools',
      description: 'Engage in interactive learning sessions using our suite of collaborative tools, AI-generated notes, and real-time feedback.',
      details: [
        'Interactive whiteboard and code editor',
        'AI-powered note taking and summaries',
        'Real-time progress tracking',
        'Personalized learning recommendations'
      ],
      color: 'purple'
    }
  ];

  const benefits = [
    {
      title: 'Instant Availability',
      description: 'AI teachers are available 24/7, no scheduling conflicts',
      icon: '⚡'
    },
    {
      title: 'Personalized Learning',
      description: 'Adaptive teaching that adjusts to your pace and style',
      icon: '🎯'
    },
    {
      title: 'Unlimited Practice',
      description: 'Practice as much as you want without time constraints',
      icon: '🔄'
    },
    {
      title: 'Progress Tracking',
      description: 'Detailed analytics and progress monitoring',
      icon: '📊'
    }
  ];

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="glass-card px-4 py-2 bg-teal-500/20 border-teal-400/30">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-teal-300" />
                <span className="text-teal-300 text-sm font-medium">How It Works</span>
              </div>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Your Learning Journey
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400 block mt-2">
              Made Simple
            </span>
          </h1>
          
          <p className="text-lg text-white/70 max-w-3xl mx-auto leading-relaxed">
            Getting started with SkillLink AI is simple and intuitive. Follow these three steps 
            to begin your personalized learning journey with AI teachers.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={index} className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <div className="glass-card p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                        step.color === 'blue' ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30' :
                        step.color === 'teal' ? 'bg-teal-500/20 text-teal-300 border border-teal-400/30' :
                        'bg-purple-500/20 text-purple-300 border border-purple-400/30'
                      }`}>
                        {step.number}
                      </div>
                      <div className={`w-16 h-16 rounded-lg flex items-center justify-center glass-card ${
                        step.color === 'blue' ? 'bg-blue-500/20 border-blue-400/30' :
                        step.color === 'teal' ? 'bg-teal-500/20 border-teal-400/30' :
                        'bg-purple-500/20 border-purple-400/30'
                      }`}>
                        <step.icon className={`h-8 w-8 ${
                          step.color === 'blue' ? 'text-blue-300' :
                          step.color === 'teal' ? 'text-teal-300' :
                          'text-purple-300'
                        }`} />
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {step.title}
                    </h3>
                    
                    <p className="text-white/70 text-lg leading-relaxed mb-6">
                      {step.description}
                    </p>

                    <ul className="space-y-3">
                      {step.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                          <span className="text-white/80">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex-1">
                  <div className={`glass-card p-8 bg-gradient-to-br ${
                    step.color === 'blue' ? 'from-blue-500/10 to-blue-600/5 border-blue-400/30' :
                    step.color === 'teal' ? 'from-teal-500/10 to-teal-600/5 border-teal-400/30' :
                    'from-purple-500/10 to-purple-600/5 border-purple-400/30'
                  }`}>
                    <div className="aspect-video bg-gradient-to-br from-white/5 to-white/10 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <step.icon className={`h-16 w-16 mx-auto mb-4 ${
                          step.color === 'blue' ? 'text-blue-300' :
                          step.color === 'teal' ? 'text-teal-300' :
                          'text-purple-300'
                        }`} />
                        <p className="text-white/60">Interactive Demo</p>
                        <p className="text-white/40 text-sm">Step {step.number} Visualization</p>
                      </div>
                    </div>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div className="lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2 lg:mt-16">
                    <ArrowRight className="h-8 w-8 text-white/30 rotate-90 lg:rotate-0" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              Why AI Teachers Work Better
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              AI teachers offer unique advantages that traditional tutoring can't match.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="glass-card p-6 text-center hover:scale-105 transition-all duration-300">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-3">{benefit.title}</h3>
                <p className="text-white/70 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-400/30">
            <h2 className="text-2xl font-bold text-white mb-8 text-center">
              Complete Learning Cycle
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="glass-card p-4 bg-green-500/20 border-green-400/30 mb-4">
                  <div className="text-2xl mb-2">📝</div>
                  <h3 className="text-white font-medium">Assessment</h3>
                </div>
                <p className="text-white/70 text-sm">Initial skill evaluation and goal setting</p>
              </div>
              
              <div className="text-center">
                <div className="glass-card p-4 bg-blue-500/20 border-blue-400/30 mb-4">
                  <div className="text-2xl mb-2">🎓</div>
                  <h3 className="text-white font-medium">Learning</h3>
                </div>
                <p className="text-white/70 text-sm">Interactive sessions with AI teachers</p>
              </div>
              
              <div className="text-center">
                <div className="glass-card p-4 bg-purple-500/20 border-purple-400/30 mb-4">
                  <div className="text-2xl mb-2">🏆</div>
                  <h3 className="text-white font-medium">Mastery</h3>
                </div>
                <p className="text-white/70 text-sm">Skill certification and portfolio building</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-12 bg-gradient-to-r from-teal-500/10 to-blue-500/10 border-teal-400/30">
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have already discovered the power of AI-enhanced learning.
            </p>
            <button className="glass-button bg-teal-500/20 text-teal-300 border-teal-400/30 hover:bg-teal-500/30 px-8 py-4 text-lg font-semibold">
              🚀 Find My AI Teacher Match
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorksPage;