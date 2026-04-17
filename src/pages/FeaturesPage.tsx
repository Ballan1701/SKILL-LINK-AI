import React from 'react';
import { Brain, RefreshCw, Code2, Trophy, Shield, Zap, Users, MessageSquare, BarChart3, Clock, Globe, Sparkles } from 'lucide-react';

const FeaturesPage: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI Matching Engine',
      description: 'Advanced algorithms analyze your learning style, goals, and preferences to connect you with the perfect AI teacher.',
      details: ['Personality-based matching', 'Learning style analysis', 'Goal-oriented pairing', 'Continuous optimization'],
      color: 'blue'
    },
    {
      icon: RefreshCw,
      title: 'Skill Barter Credits System',
      description: 'Earn credits by teaching others, then use those credits to learn new skills. Fair value exchange without money.',
      details: ['1:1 credit ratio', 'Automatic tracking', 'Flexible redemption', 'Community-driven economy'],
      color: 'teal'
    },
    {
      icon: Code2,
      title: 'Interactive Learning Tools',
      description: 'Built-in whiteboard, code editor, and AI-powered notes for seamless collaborative learning experiences.',
      details: ['Real-time collaboration', 'Multi-language code support', 'AI note generation', 'Screen sharing'],
      color: 'purple'
    },
    {
      icon: Trophy,
      title: 'Gamified Progress Tracking',
      description: 'Earn badges, build your teaching portfolio, and track your learning journey with detailed analytics.',
      details: ['Achievement badges', 'Progress milestones', 'Skill certifications', 'Portfolio builder'],
      color: 'orange'
    },
    {
      icon: Shield,
      title: 'Verified Network',
      description: 'Safe, trusted community with verified profiles and comprehensive safety measures.',
      details: ['Identity verification', 'Background checks', 'Community guidelines', '24/7 moderation'],
      color: 'green'
    },
    {
      icon: Zap,
      title: 'Instant AI Matching',
      description: 'No waiting or ghosted requests. Get matched with AI teachers instantly, available 24/7.',
      details: ['Immediate responses', '24/7 availability', 'No scheduling conflicts', 'Always ready to learn'],
      color: 'red'
    },
    {
      icon: Users,
      title: 'Peer Learning Network',
      description: 'Connect with fellow students, form study groups, and learn collaboratively.',
      details: ['Study group formation', 'Peer mentorship', 'Community forums', 'Collaborative projects'],
      color: 'indigo'
    },
    {
      icon: MessageSquare,
      title: 'Smart Communication',
      description: 'AI-enhanced messaging with translation, scheduling assistance, and learning recommendations.',
      details: ['Real-time translation', 'Smart scheduling', 'Learning suggestions', 'Progress updates'],
      color: 'pink'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Detailed insights into your learning patterns, strengths, and areas for improvement.',
      details: ['Learning analytics', 'Performance metrics', 'Strength identification', 'Improvement suggestions'],
      color: 'cyan'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'bg-blue-500/20 text-blue-300 border-blue-400/30',
      teal: 'bg-teal-500/20 text-teal-300 border-teal-400/30',
      purple: 'bg-purple-500/20 text-purple-300 border-purple-400/30',
      orange: 'bg-orange-500/20 text-orange-300 border-orange-400/30',
      green: 'bg-green-500/20 text-green-300 border-green-400/30',
      red: 'bg-red-500/20 text-red-300 border-red-400/30',
      indigo: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30',
      pink: 'bg-pink-500/20 text-pink-300 border-pink-400/30',
      cyan: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30'
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="glass-card px-4 py-2 bg-purple-500/20 border-purple-400/30">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-purple-300" />
                <span className="text-purple-300 text-sm font-medium">Platform Features</span>
              </div>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Powerful Features for
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 block mt-2">
              Seamless Learning
            </span>
          </h1>
          
          <p className="text-lg text-white/70 max-w-3xl mx-auto leading-relaxed">
            Discover the comprehensive suite of tools and features that make SkillLink AI 
            the most advanced peer-to-peer learning platform available.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card p-8 hover:scale-105 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-all duration-300 glass-card ${getColorClasses(feature.color)}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-white/70 leading-relaxed mb-4">
                  {feature.description}
                </p>

                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center space-x-2 text-sm">
                      <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                      <span className="text-white/60">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Why Choose SkillLink AI?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="glass-card p-3 bg-blue-500/20 border-blue-400/30">
                    <Clock className="h-6 w-6 text-blue-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">24/7 Availability</h3>
                    <p className="text-white/70">AI teachers are always available, no scheduling conflicts or time zone issues.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="glass-card p-3 bg-green-500/20 border-green-400/30">
                    <Globe className="h-6 w-6 text-green-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Global Accessibility</h3>
                    <p className="text-white/70">Learn from anywhere in the world with multi-language support and cultural adaptation.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="glass-card p-3 bg-purple-500/20 border-purple-400/30">
                    <Brain className="h-6 w-6 text-purple-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Personalized Learning</h3>
                    <p className="text-white/70">AI adapts to your learning style, pace, and preferences for optimal results.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-400/30">
              <h3 className="text-2xl font-bold text-white mb-6">Platform Statistics</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">98%</div>
                  <div className="text-white/70 text-sm">Match Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">24/7</div>
                  <div className="text-white/70 text-sm">AI Availability</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">50+</div>
                  <div className="text-white/70 text-sm">Subject Areas</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-400 mb-2">500+</div>
                  <div className="text-white/70 text-sm">Active Students</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-12 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-400/30">
            <h2 className="text-3xl font-bold text-white mb-6">
              Experience These Features Today
            </h2>
            <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
              Join thousands of students already benefiting from our advanced AI-powered learning platform.
            </p>
            <button className="glass-button bg-blue-500/20 text-blue-300 border-blue-400/30 hover:bg-blue-500/30 px-8 py-4 text-lg font-semibold">
              🚀 Start Learning Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;