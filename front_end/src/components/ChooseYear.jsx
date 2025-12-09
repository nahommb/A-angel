import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { useAuth } from './context/Authcontext';

const softwareyearData = [
  { year: 1, color: 'from-blue-400 to-blue-600' },
  { year: 2, color: 'from-green-400 to-green-600' },
  { year: 3, color: 'from-purple-400 to-purple-600' },
  { year: 4, color: 'from-yellow-400 to-yellow-600' },
  { year: 5, color: 'from-red-400 to-red-600' },
];
const computersciencedata= [
  { year: 1, color: 'from-blue-400 to-blue-600' },
  { year: 2, color: 'from-green-400 to-green-600' },
  { year: 3, color: 'from-purple-400 to-purple-600' },
  { year: 4, color: 'from-yellow-400 to-yellow-600' },
];
function ChooseYear() {
  const user = useAuth()
  const [hoveredYear, setHoveredYear] = useState(null);
 const department=user?.currentuser?.department;
  return (
    <section className="min-h-screen py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-12 text-gray-800"
        >
          Select Your Academic Year
        </motion.h2>

        {department=="software"?<div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {softwareyearData.map(({ year, color }) => (
            <motion.div
              key={year}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: year * 0.1 }}
              whileHover={{ scale: 1.05 }}
              onMouseEnter={() => setHoveredYear(year)}
              onMouseLeave={() => setHoveredYear(null)}
            >
              <Link to={`year/${year}`}>
                <div className={`bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100 ${
                  hoveredYear === year ? 'ring-2 ring-offset-2' : ''
                } ${
                  hoveredYear === year 
                    ? color.replace('from', 'ring').replace('to', '') 
                    : ''
                }`}>
                  <div
                    className={`w-14 h-14 flex items-center justify-center rounded-xl mb-5 text-white font-bold text-lg bg-gradient-to-r ${color}`}
                  >
                    {year}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Year {year}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {year === 1 && 'Freshman year - Begin your journey'}
                    {year === 2 && 'Sophomore year - Build your foundation'}
                    {year === 3 && 'Junior year - Specialize your skills'}
                    {year === 4 && 'Senior year - Prepare for graduation'}
                    {year === 5 && 'Final year - Master your craft'}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
:<div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
{computersciencedata.map(({ year, color }) => (
  <motion.div
    key={year}
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3, delay: year * 0.1 }}
    whileHover={{ scale: 1.05 }}
    onMouseEnter={() => setHoveredYear(year)}
    onMouseLeave={() => setHoveredYear(null)}
  >
    <Link to={`year/${year}`}>
      <div className={`bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100 ${
        hoveredYear === year ? 'ring-2 ring-offset-2' : ''
      } ${
        hoveredYear === year 
          ? color.replace('from', 'ring').replace('to', '') 
          : ''
      }`}>
        <div
          className={`w-14 h-14 flex items-center justify-center rounded-xl mb-5 text-white font-bold text-lg bg-gradient-to-r ${color}`}
        >
          {year}
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          Year {year}
        </h3>
        <p className="text-gray-600 text-sm">
          {year === 1 && 'Freshman year - Begin your journey'}
          {year === 2 && 'Sophomore year - Build your foundation'}
          {year === 3 && 'Junior year - Specialize your skills'}
          {year === 4 && 'Senior year - Prepare for graduation'}
          {year === 5 && 'Final year - Master your craft'}
        </p>
      </div>
    </Link>
  </motion.div>
))}
</div>
}
        {hoveredYear && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 text-center"
          >
            <p className="text-gray-600">
              You're selecting: <span className="font-semibold">Year {hoveredYear}</span>
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default ChooseYear;