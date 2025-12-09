import React from 'react';
import { GraduationCap, BarChart2, Lightbulb, ArrowRight } from 'lucide-react';

const steps = [
  {
    title: 'Create Your Account',
    description: 'Sign up with your student ID and department to get started.',
    icon: GraduationCap,
    bg: 'from-indigo-500 to-purple-600'
  },
  {
    title: 'Input Your Grades',
    description: 'Enter your academic performance and courses taken so far.',
    icon: BarChart2,
    bg: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Get Smart Suggestions',
    description: 'AISGP provides personalized course, department, and strategy recommendations.',
    icon: Lightbulb,
    bg: 'from-orange-500 to-yellow-400'
  }
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">
          🚀 How <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">AISGP</span> Works
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-white rounded-xl shadow-lg p-6 border hover:shadow-xl transition group"
            >
              <div
                className={`w-14 h-14 flex items-center justify-center rounded-xl mb-4 mx-auto bg-gradient-to-r ${step.bg} text-white`}
              >
                <step.icon size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute right-[-32px] top-1/2 transform -translate-y-1/2 text-purple-300">
                  <ArrowRight size={24} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
