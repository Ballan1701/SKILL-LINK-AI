import React from 'react';
import { Star, Quote, TrendingUp, Award, Users, Sparkles } from 'lucide-react';

const StoriesPage: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Computer Science Student',
      university: 'Stanford University',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: 'SkillLink AI completely transformed my learning experience. The AI teacher matched to me understood exactly how I learn best and adapted the teaching style perfectly. I went from struggling with machine learning concepts to building my own AI projects in just 3 months.',
      rating: 5,
      subject: 'Machine Learning',
      achievement: 'Built 3 AI projects',
      timeframe: '3 months',
      beforeAfter: {
        before: 'Struggling with ML concepts',
        after: 'Building AI projects confidently'
      }
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      role: 'Digital Marketing Student',
      university: 'UC Berkeley',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: 'The AI teacher was available whenever I needed help, even at 2 AM when I was working on projects. The personalized feedback and instant responses made learning so much more efficient. I landed my dream internship thanks to the skills I developed.',
      rating: 5,
      subject: 'Digital Marketing',
      achievement: 'Landed dream internship',
      timeframe: '4 months',
      beforeAfter: {
        before: 'No marketing experience',
        after: 'Marketing internship at top company'
      }
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Business Student',
      university: 'MIT',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: 'What impressed me most was how the AI teacher remembered everything from our previous sessions and built upon it. The progress tracking showed me exactly how far I\'d come. I went from being terrified of public speaking to presenting at conferences.',
      rating: 5,
      subject: 'Public Speaking',
      achievement: 'Speaking at conferences',
      timeframe: '6 months',
      beforeAfter: {
        before: 'Terrified of public speaking',
        after: 'Confident conference speaker'
      }
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Engineering Student',
      university: 'Carnegie Mellon',
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: 'The AI teacher helped me understand complex engineering concepts by breaking them down into digestible pieces. The interactive simulations and real-time problem solving made everything click. My grades improved dramatically.',
      rating: 5,
      subject: 'Engineering Mathematics',
      achievement: 'GPA increased by 1.2 points',
      timeframe: '2 semesters',
      beforeAfter: {
        before: 'Struggling with complex math',
        after: 'Top 10% of engineering class'
      }
    },
    {
      id: 5,
      name: 'Lisa Wang',
      role: 'Design Student',
      university: 'RISD',
      avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: 'The AI teacher\'s feedback on my design work was incredibly detailed and constructive. It helped me develop my own style while learning industry best practices. I now have a portfolio that landed me freelance clients.',
      rating: 5,
      subject: 'UI/UX Design',
      achievement: 'Freelance design business',
      timeframe: '5 months',
      beforeAfter: {
        before: 'Amateur design skills',
        after: 'Professional freelance designer'
      }
    },
    {
      id: 6,
      name: 'Alex Thompson',
      role: 'Music Student',
      university: 'Berklee',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: 'Learning music theory with an AI teacher was amazing. It could generate endless examples, play back compositions instantly, and provide detailed analysis. I composed my first symphony with the skills I learned.',
      rating: 5,
      subject: 'Music Composition',
      achievement: 'Composed first symphony',
      timeframe: '8 months',
      beforeAfter: {
        before: 'Basic music knowledge',
        after: 'Symphonic composer'
      }
    }
  ];

  const stats = [
    { number: '98%', label: 'Student Satisfaction', icon: '😊' },
    { number: '85%', label: 'Skill Improvement', icon: '📈' },
    { number: '92%', label: 'Goal Achievement', icon: '🎯' },
    { number: '24/7', label: 'AI Availability', icon: '⏰' }
  ];

  const successMetrics = [
    {
      title: 'Career Advancement',
      percentage: 78,
      description: 'Students who got promotions or new jobs',
      icon: TrendingUp
    },
    {
      title: 'Skill Certification',
      percentage: 92,
      description: 'Students who earned recognized certifications',
      icon: Award
    },
    {
      title: 'Peer Teaching',
      percentage: 65,
      description: 'Students who became peer mentors',
      icon: Users
    }
  ];

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="glass-card px-4 py-2 bg-green-500/20 border-green-400/30">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-green-300" />
                <span className="text-green-300 text-sm font-medium">Success Stories</span>
              </div>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Real Students,
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 block mt-2">
              Real Success Stories
            </span>
          </h1>
          
          <p className="text-lg text-white/70 max-w-3xl mx-auto leading-relaxed">
            Discover how students from top universities are transforming their learning 
            experience and achieving remarkable results with SkillLink AI.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="glass-card p-6 text-center hover:scale-105 transition-all duration-300">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              Measurable Impact
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Our AI-powered learning platform delivers concrete results that matter for your future.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successMetrics.map((metric, index) => (
              <div key={index} className="glass-card p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="glass-card p-3 bg-blue-500/20 border-blue-400/30">
                    <metric.icon className="h-6 w-6 text-blue-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{metric.title}</h3>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-2xl font-bold text-white">{metric.percentage}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${metric.percentage}%` }}
                    ></div>
                  </div>
                </div>
                
                <p className="text-white/70 text-sm">{metric.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              🌟 What Students Are Saying
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Real experiences from students who transformed their learning with AI teachers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="glass-card p-8 hover:scale-105 transition-all duration-300">
                <Quote className="h-8 w-8 text-blue-300 mb-4" />
                
                <p className="text-white/80 leading-relaxed mb-6 line-clamp-4">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white/20"
                  />
                  <div>
                    <h4 className="font-semibold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-white/60">{testimonial.role}</p>
                    <p className="text-sm text-blue-300">{testimonial.university}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>

                <div className="space-y-3 text-sm">
                  <div className="glass-card p-3 bg-blue-500/10 border-blue-400/30">
                    <div className="flex justify-between items-center">
                      <span className="text-blue-300 font-medium">Subject:</span>
                      <span className="text-white">{testimonial.subject}</span>
                    </div>
                  </div>
                  
                  <div className="glass-card p-3 bg-green-500/10 border-green-400/30">
                    <div className="flex justify-between items-center">
                      <span className="text-green-300 font-medium">Achievement:</span>
                      <span className="text-white text-right">{testimonial.achievement}</span>
                    </div>
                  </div>
                  
                  <div className="glass-card p-3 bg-purple-500/10 border-purple-400/30">
                    <div className="flex justify-between items-center">
                      <span className="text-purple-300 font-medium">Timeframe:</span>
                      <span className="text-white">{testimonial.timeframe}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/20">
                  <div className="text-xs text-white/60">
                    <div className="flex items-center justify-between mb-1">
                      <span>Before:</span>
                      <span className="text-red-300">{testimonial.beforeAfter.before}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>After:</span>
                      <span className="text-green-300">{testimonial.beforeAfter.after}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* University Partners */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-white mb-8">
              Trusted by Students from Leading Universities
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {['Stanford University', 'MIT', 'UC Berkeley', 'Carnegie Mellon', 'Harvard', 'RISD', 'Berklee', 'Caltech'].map((university, index) => (
                <div key={index} className="glass-card p-4 bg-white/5">
                  <div className="text-white/70 font-medium text-sm">{university}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-12 bg-gradient-to-r from-green-500/10 to-blue-500/10 border-green-400/30">
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to Write Your Success Story?
            </h2>
            <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have already transformed their learning experience with AI teachers.
            </p>
            <button className="glass-button bg-green-500/20 text-green-300 border-green-400/30 hover:bg-green-500/30 px-8 py-4 text-lg font-semibold">
              🚀 Start Your Journey Today
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StoriesPage;