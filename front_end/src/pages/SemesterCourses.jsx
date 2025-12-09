import React, { useEffect, useState, useCallback } from 'react'; // Added useCallback
import {
  ChevronDown,
  ChevronUp,
  CheckCircle,
  Book,
  Clock,
  ArrowRightCircle,
  AlertTriangle, // For error icon
  Info, // For info icon
} from 'lucide-react';
import basepath from '@/components/Url';
import { useAuth } from '@/components/context/Authcontext';

const getHeaderColor = (index) => {
  const colors = [
    'bg-gradient-to-r from-blue-600 to-indigo-700',
    'bg-gradient-to-r from-purple-600 to-pink-600',
    'bg-gradient-to-r from-emerald-500 to-teal-700',
    'bg-gradient-to-r from-orange-500 to-amber-600',
    'bg-gradient-to-r from-red-500 to-rose-600',
    'bg-gradient-to-r from-cyan-500 to-sky-600',
  ];
  return colors[index % colors.length];
};

// Helper function to get prerequisite details for a specific course
// Returns an array of courses that are prerequisites FOR courseId
const getPrerequisitesForCourse = (courseId, allPrerequisiteRelationships) => {
  if (!allPrerequisiteRelationships || !allPrerequisiteRelationships.length) return [];
  return allPrerequisiteRelationships
    .filter(prereq => prereq.course_id === courseId) // Find rules where course_id is the course we are looking at
    .map(prereq => ({
      id: prereq.actual_required_course_id,   // The ID of the course that IS the prerequisite
      code: prereq.required_course_code,      // The CODE of the course that IS the prerequisite
      name: prereq.required_course_name,      // The NAME of the course that IS the prerequisite
      minGrade: prereq.minimum_grade,
      relationshipId: prereq.prerequisite_id
    }));
};

// Helper function to find courses for which the given course (courseId) IS a prerequisite
// Returns an array of courses that HAVE courseId as their prerequisite
const getRequiredForCourses = (courseId, allPrerequisiteRelationships) => {
  if (!allPrerequisiteRelationships || !allPrerequisiteRelationships.length) return [];
  return allPrerequisiteRelationships
    // Find rules where actual_required_course_id is the course we are looking at
    .filter(prereq => prereq.actual_required_course_id === courseId) 
    .map(prereq => ({
      id: prereq.course_id,                 // The ID of the course that REQUIRES the current course
      code: prereq.course_code,             // The CODE of the course that REQUIRES the current course
      name: prereq.course_name,             // The NAME of the course that REQUIRES the current course
      // minGrade of this relationship is not directly relevant when listing what *this* course is a prereq for,
      // but could be useful context if needed. The grade applies to the prereq (current courseId).
      relationshipId: prereq.prerequisite_id
    }));
};


const SemesterCourses = () => {
  const user = useAuth();
  const departmentNameFromAuth = user?.currentuser?.department; // e.g., "computerscience"

  const [expandedSemester, setExpandedSemester] = useState(null);
  // `coursesInDepartment` will store courses specific to the user's department
  const [coursesInDepartment, setCoursesInDepartment] = useState([]); 
  const [allPrerequisites, setAllPrerequisites] = useState([]);
  const [semesterData, setSemesterData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // It's good practice to keep this mapping, but ensure the keys match exactly
  // what `user.currentuser.department` provides (case-sensitive).
  const departmentMap = {
    'software': 1,
    'computerscience': 2,
    'informationtechnology': 4, // Assuming this is the exact string from auth
    'freshman': 3,
    // Add other mappings if necessary
  };
  
  // Get departmentId from the map, defaulting if not found or departmentNameFromAuth is undefined
  const departmentId = departmentNameFromAuth ? (departmentMap[departmentNameFromAuth.toLowerCase().replace(/\s+/g, '')] || null) : null;

  useEffect(() => {
    const fetchData = async () => {
      if (!departmentId) {
        setError("Department information is not available. Cannot load courses.");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);
      try {
        // Fetch courses for the specific department
        // The backend endpoint /course/:id (getCoursesByYear) returns courses for that department_id
        const coursesPromise = basepath.get(`/course/${departmentId}`);
        
        // Fetch ALL prerequisite relationships from the entire system
        const prereqsPromise = basepath.get('/prerequisite');

        const [coursesRes, prereqsRes] = await Promise.all([coursesPromise, prereqsPromise]);

        setCoursesInDepartment(coursesRes.data || []);
        setAllPrerequisites(prereqsRes.data || []);

        const completedCourses = JSON.parse(localStorage.getItem('completedCourses') || '[]');
        
        // Pass the fetched department-specific courses and all prerequisite relationships
        const organizedData = organizeCoursesBySemester(
          coursesRes.data || [], // Courses for the current department
          prereqsRes.data || [], // All prerequisite relationships
          completedCourses
        );
        setSemesterData(organizedData);

      } catch (err) {
        console.error('Error fetching data:', err.response?.data?.message || err.message);
        setError(`Failed to load course data (${err.response?.status || 'Network Error'}). Please try again later.`);
      } finally {
        setIsLoading(false);
      }
    };

    if (departmentNameFromAuth) { // Only fetch if department name is available
      fetchData();
    } else {
      setError("User department not found. Cannot load courses.");
      setIsLoading(false);
    }
  }, [departmentId, departmentNameFromAuth]); // Depend on departmentId and the original name

  // This function organizes courses specific to a department by semester
  // and enriches them with prerequisite information from the global list of prerequisites.
  const organizeCoursesBySemester = useCallback((departmentSpecificCourses, allPrereqRelationships, completedCourseIds) => {
    const semesters = {};

    departmentSpecificCourses.forEach((course) => {
      const key = `Year ${course.year_offered} Sem ${course.semester_offered}`;
      if (!semesters[key]) {
        semesters[key] = {
          year: `Year ${course.year_offered}`,
          semester: `Semester ${course.semester_offered}`,
          courses: [],
          completedCredits: 0, // Renamed for clarity
        };
      }

      const courseCompleted = completedCourseIds.includes(course.course_id);
      
      // Get details of courses that ARE prerequisites FOR THIS `course`
      const prerequisitesForThisCourse = getPrerequisitesForCourse(course.course_id, allPrereqRelationships);
      
      // Get details of courses for which THIS `course` IS a prerequisite
      const thisCourseIsPrerequisiteFor = getRequiredForCourses(course.course_id, allPrereqRelationships);

      semesters[key].courses.push({
        id: course.course_id,
        code: course.code, // Assuming 'code' is the course code from your DB
        name: course.course_name,
        creditHours: course.credits,
        completed: courseCompleted,
        description: course.description || 'No description available.',
        // Store the detailed objects
        prerequisiteDetails: prerequisitesForThisCourse,      // Array of courses needed BEFORE this one
        isPrerequisiteForDetails: thisCourseIsPrerequisiteFor, // Array of courses that NEED this one
      });

      if (courseCompleted) {
        semesters[key].completedCredits += course.credits;
      }
    });

    return Object.values(semesters).sort((a, b) => {
      const yearA = parseInt(a.year.split(" ")[1]);
      const yearB = parseInt(b.year.split(" ")[1]);
      if (yearA !== yearB) return yearA - yearB;
      return parseInt(a.semester.split(" ")[1]) - parseInt(b.semester.split(" ")[1]);
    });
  }, []); // useCallback as this function structure doesn't change based on external state/props if args are passed

  // --- JSX (Rendering Part) ---

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 py-10 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-700">Loading Courses...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 py-10 px-4 flex items-center justify-center">
        <div className="text-center p-6 bg-white shadow-lg rounded-lg max-w-md">
            <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-xl font-semibold text-red-600">Oops! Something went wrong.</p>
          <p className="mt-2 text-gray-700">{error}</p>
          <button 
            onClick={() => window.location.reload()} // Simple retry, or could re-trigger fetchData
            className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center mb-12 text-gray-800">
          📚 Your Semester Courses
        </h1>

        {semesterData.length === 0 && (
          <div className="text-center text-gray-500 mt-10 bg-white p-8 rounded-lg shadow-md">
            <Info className="h-10 w-10 text-blue-500 mx-auto mb-3" />
            <p className="text-lg">No courses found for your department and selected criteria.</p>
            <p className="text-sm mt-2">This might be because no courses are offered, or there's an issue fetching data.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {semesterData.map((sem, i) => {
            const totalCreditsInSemester = sem.courses.reduce((sum, c) => sum + c.creditHours, 0);
            const completedCreditsInSemester = sem.completedCredits;
            const percentageCompleted = totalCreditsInSemester > 0 
              ? Math.round((completedCreditsInSemester / totalCreditsInSemester) * 100) 
              : 0;
            const isExpanded = expandedSemester === `${sem.year}-${sem.semester}`; // Use a unique key for expansion

            return (
              <div key={`${sem.year}-${sem.semester}`} className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
                <div className={`px-6 py-5 ${getHeaderColor(i)} text-white`}>
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold">{sem.year}, {sem.semester}</h2>
                    <span className="text-sm bg-white/25 px-2.5 py-1 rounded-full font-medium">
                      {sem.courses.length} Course{sem.courses.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="mt-3 text-sm text-white/90">
                    <div className="flex justify-between mb-1 items-center">
                      <span className="font-medium">Progress:</span>
                      <span>{completedCreditsInSemester} / {totalCreditsInSemester} Credits ({percentageCompleted}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-white/30 rounded-full">
                      <div
                        className="h-2.5 bg-white rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${percentageCompleted}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-gray-700">Course List</h3>
                    {sem.courses.length > 0 && (
                        <button 
                            onClick={() => setExpandedSemester(isExpanded ? null : `${sem.year}-${sem.semester}`)}
                            aria-expanded={isExpanded}
                            aria-controls={`semester-courses-${i}`}
                            className="text-indigo-600 hover:text-indigo-800 transition-colors p-1 -m-1 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                        {isExpanded ? (
                            <ChevronUp className="w-6 h-6" />
                        ) : (
                            <ChevronDown className="w-6 h-6" />
                        )}
                        </button>
                    )}
                  </div>

                  {sem.courses.length === 0 ? (
                    <p className="text-sm text-gray-500 italic">No courses listed for this semester.</p>
                  ) : (
                    <ul className="space-y-4" id={`semester-courses-${i}`}>
                      {(isExpanded ? sem.courses : sem.courses.slice(0, 2)).map((course) => (
                        <li key={course.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50/50 hover:bg-gray-50 transition-colors">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="font-bold text-gray-800 text-base flex items-center">
                              {course.completed && (
                                <CheckCircle className="text-green-500 h-5 w-5 mr-2 flex-shrink-0" />
                              )}
                              {course.code}: {course.name}
                            </h4>
                            <span className="text-xs font-medium text-gray-600 bg-gray-200 px-2 py-0.5 rounded-full flex items-center">
                              <Book className="h-3 w-3 mr-1" /> {course.creditHours} Cr
                            </span>
                          </div>
                          
                          {course.description && (
                            <p className="text-xs text-gray-600 mt-1 mb-2 leading-relaxed">{course.description}</p>
                          )}

                          {/* Prerequisite Details Section */}
                          {course.prerequisiteDetails && course.prerequisiteDetails.length > 0 && (
                            <div className="mt-3 pt-2 border-t border-gray-200 text-xs">
                              <p className="font-semibold text-gray-700 mb-1">Needs Prerequisite(s):</p>
                              <ul className="space-y-1">
                                {course.prerequisiteDetails.map((prereq) => (
                                  <li key={prereq.id} className="text-gray-600 flex items-center">
                                    <Clock size={12} className="mr-1.5 text-blue-500 flex-shrink-0" />
                                    {prereq.code} - {prereq.name}
                                    {prereq.minGrade && (
                                      <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full font-medium">
                                        Min: {prereq.minGrade}
                                      </span>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Is Prerequisite For Section */}
                          {course.isPrerequisiteForDetails && course.isPrerequisiteForDetails.length > 0 && (
                            <div className="mt-3 pt-2 border-t border-gray-200 text-xs">
                              <p className="font-semibold text-gray-700 mb-1">Is Prerequisite For:</p>
                                <div className="flex flex-wrap gap-1.5 mt-1">
                                  {course.isPrerequisiteForDetails.map((reqCourse) => ( // reqCourse is a course that DEPENDS on the current 'course'
                                    <span
                                      key={reqCourse.id}
                                      className="flex items-center bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium"
                                      title={`This course is a prerequisite for ${reqCourse.code} - ${reqCourse.name}`}
                                    >
                                      <ArrowRightCircle size={12} className="mr-1 text-purple-500 flex-shrink-0" />
                                      {reqCourse.code} - {reqCourse.name} {/* Displaying only code for brevity in tags */}
                                    </span>
                                  ))}
                                </div>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}

                  {sem.courses.length > 2 && (
                    <button
                      onClick={() => setExpandedSemester(isExpanded ? null : `${sem.year}-${sem.semester}`)}
                      className="w-full text-sm text-indigo-600 hover:text-indigo-800 mt-4 py-2 font-medium flex items-center justify-center"
                    >
                      {isExpanded ? 'Show Less' : `Show ${sem.courses.length - 2} More`}
                      {isExpanded ? <ChevronUp size={16} className="ml-1"/> : <ChevronDown size={16} className="ml-1"/>}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SemesterCourses;