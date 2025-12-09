import React from 'react';
import {
  ExclamationTriangleIcon,
  ChartBarIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

const features = [
  {
    title: "Smart Course Recommendations",
    description: "Get AI-powered course suggestions based on your academic strengths and career goals.",
    icon: AcademicCapIcon,
    bg: "from-indigo-500 to-purple-600"
  },
  {
    title: "Performance Analytics",
    description: "Track your semester-wise performance with detailed visualizations and insights.",
    icon: ChartBarIcon,
    bg: "from-blue-500 to-teal-500"
  },
  {
    title: "Prerequisite Alerts",
    description: "Receive early warnings about foundational courses needing improvement.",
    icon: ExclamationTriangleIcon,
    bg: "from-orange-500 to-red-500"
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          🌟 Key Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div
                className={`w-14 h-14 flex items-center justify-center rounded-xl mb-5 bg-gradient-to-r ${feature.bg}`}
              >
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
