import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const semesterData = [
  { 
    number: 1,
    color: 'from-blue-400 to-indigo-600',
    title: 'First Semester',
    description: 'Begin your academic journey with foundational courses'
  },
  { 
    number: 2,
    color: 'from-emerald-400 to-teal-600',
    title: 'Second Semester',
    description: 'Build on your knowledge with intermediate concepts'
  }
];

function ChooseSemester() {
  const [hoveredSemester, setHoveredSemester] = useState(null);

  return (
    <section className="min-h-screen py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-12 text-gray-800"
        >
          Select Your Semester
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-md mx-auto">
          {semesterData.map(({ number, color, title, description }) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: number * 0.15 }}
              whileHover={{ scale: 1.03 }}
              onMouseEnter={() => setHoveredSemester(number)}
              onMouseLeave={() => setHoveredSemester(null)}
            >
              <Link to={`${number}`}>
                <div className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100 ${
                  hoveredSemester === number ? 'ring-2 ring-offset-2' : ''
                } ${
                  hoveredSemester === number 
                    ? color.replace('from', 'ring').replace('to', '') 
                    : ''
                }`}>
                  <div
                    className={`w-16 h-16 flex items-center justify-center rounded-xl mb-6 text-white font-bold text-xl bg-gradient-to-r ${color}`}
                  >
                    {number}
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                    {title}
                  </h3>
                  <p className="text-gray-600">
                    {description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {hoveredSemester && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-10 text-center"
          >
            <p className="text-lg text-gray-700">
              Selected: <span className="font-bold">Semester {hoveredSemester}</span>
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default ChooseSemester;