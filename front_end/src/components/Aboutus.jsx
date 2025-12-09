import React from 'react';
import { Users, Brain, Star } from 'lucide-react';

const Aboutus = () => {
  return (
    <section className="bg-gradient-to-br from-indigo-50 via-purple-50 to-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          🤖 About <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">AISGP</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-lg">
          AISGP (AI Student Guidance Platform) is a smart educational assistant built to help students navigate their academic journey with confidence, clarity, and personalized support.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {/* Feature 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border hover:shadow-xl transition">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-600 text-white mb-4 mx-auto">
              <Users size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Student-Centered</h3>
            <p className="text-gray-600 text-sm">
              Everything we build revolves around student needs — from course selection to performance support.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border hover:shadow-xl transition">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-indigo-600 to-blue-500 text-white mb-4 mx-auto">
              <Brain size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">AI Intelligence</h3>
            <p className="text-gray-600 text-sm">
              We use machine learning to personalize recommendations, track progress, and offer insightful alerts.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border hover:shadow-xl transition">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-orange-500 to-amber-500 text-white mb-4 mx-auto">
              <Star size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Success-Oriented</h3>
            <p className="text-gray-600 text-sm">
              Our mission is to see every student succeed — academically, professionally, and personally.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutus;
