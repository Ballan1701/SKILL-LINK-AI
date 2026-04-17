import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How do Skill Barter Credits work?',
      answer: 'When you teach someone for 1 hour, you earn 1 credit. You can then use that credit to learn from another student for 1 hour. This creates a fair value exchange without any money involved.'
    },
    {
      question: 'Is SkillLink free to use?',
      answer: 'Yes! SkillLink is completely free. There are no subscription fees, hidden costs, or transaction charges. We believe knowledge sharing should be accessible to all students.'
    },
    {
      question: 'Can I teach even if I\'m not a certified expert?',
      answer: 'Absolutely! You don\'t need formal certifications. If you have knowledge that can help fellow students, you can teach. Our community values peer learning and practical experience.'
    },
    {
      question: 'How does the AI matching work?',
      answer: 'Our AI analyzes your learning goals, teaching skills, availability, learning style, and communication preferences to match you with compatible peers. The more you use the platform, the better the matches become.'
    },
    {
      question: 'What if someone doesn\'t show up for a session?',
      answer: 'We have a reputation and commitment score system. Users who frequently miss sessions see their scores drop, affecting their ability to get matched. We also have a rescheduling system for genuine conflicts.'
    },
    {
      question: 'Can I learn multiple skills at the same time?',
      answer: 'Yes! You can be learning multiple skills and teaching multiple skills simultaneously. Our credit system tracks everything automatically, and you can manage all your sessions in one dashboard.'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about SkillLink
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <button
                className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;