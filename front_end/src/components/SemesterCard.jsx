import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, Users, ArrowRight } from 'lucide-react';

const SemesterCard = ({ semester }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleCourseClick = (courseId) => {
    setSelectedCourse(selectedCourse === courseId ? null : courseId);
  };

  const getStatusColor = (status) => {
    const colors = {
      'Open': 'bg-emerald-100 text-emerald-800',
      'Closed': 'bg-red-100 text-red-800',
      'Waitlist': 'bg-amber-100 text-amber-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div 
        className="bg-gradient-to-r from-violet-500 to-purple-500 p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between text-white">
          <div>
            <h2 className="text-2xl font-bold">{semester.name} {semester.year}</h2>
            <p className="text-sm opacity-90">{semester.courses.length} Courses Available</p>
          </div>
          <button className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center">
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
      </div>

      <div className={`transition-all duration-300 ${isExpanded ? 'max-h-[1000px]' : 'max-h-0'} overflow-hidden`}>
        <div className="p-6 space-y-4">
          {semester.courses.map((course) => (
            <div key={course.id} className="group">
              <div 
                className={`p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                  selectedCourse === course.id 
                    ? 'bg-violet-50 shadow-inner' 
                    : 'hover:bg-gray-50'
                }`}
                onClick={() => handleCourseClick(course.id)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-mono text-violet-600 bg-violet-100 px-2 py-1 rounded">
                        {course.code}
                      </span>
                      <h3 className="font-semibold text-gray-800">{course.name}</h3>
                    </div>
                    <div className="mt-2 flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock size={16} />
                        {course.credits} credits
                      </span>
                      <span className="flex items-center gap-1">
                        <Users size={16} />
                        {course.professor}
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(course.status)}`}>
                    {course.status}
                  </span>
                </div>

                <div className={`mt-4 transition-all duration-300 ${
                  selectedCourse === course.id ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden`}>
                  <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                  
                  {course.prerequisiteFor.length > 0 && (
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        <ArrowRight size={16} className="text-violet-500" />
                        Required for:
                      </span>
                      {course.prerequisiteFor.map(prereq => (
                        <span 
                          key={prereq}
                          className="text-xs bg-violet-100 text-violet-700 px-2 py-1 rounded"
                        >
                          {prereq}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SemesterCard;