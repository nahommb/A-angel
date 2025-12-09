import { useAuth } from '@/components/context/Authcontext';
import basepath from '@/components/Url';
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

function GradeInputForm() {
  const user = useAuth();
  const department = user?.currentuser?.department;
  const semester = useLocation().pathname.split("/")[4];
  const year = useLocation().pathname.split("/")[3];
  const [responseMessage, setResponseMessage] = useState("");

  const departmentMap = {
    software: 1,
    computerscience: 2,
    freshman: 3,
    informationtechnology:4
  };

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    if (!department || !year || !semester) return;

    const departmentId = departmentMap[department];
    if (!departmentId) return;

    const fetchCourses = async () => {
      try {
        const response = await basepath.get(`/course/${year}/${semester}?departmentId=${departmentId}`);
        const coursesWithGrades = response.data.map(course => ({
          ...course,
          grade: ''
        }));
        setCourses(coursesWithGrades);
      } catch (err) {
        console.log(err);
      }
    };

    fetchCourses();
  }, [department, year, semester]);

  const handleGradeChange = (course_id, value) => {
    setCourses(courses.map(course =>
      course.course_id === course_id ? { ...course, grade: value } : course
    ));
  };

  const calculateGradePoint = (gradeLetter) => {
    const gradeMap = {
      'A': 4.0,
      'A-': 3.7,
      'B+': 3.3,
      'B': 3.0,
      'B-': 2.7,
      'C+': 2.3,
      'C': 2.0,
      'D': 1.0,
      'F': 0.0
    };
    return gradeMap[gradeLetter] || 0.0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const gradedCourses = courses.filter(course => course.grade);

      if (gradedCourses.length === 0) {
        setResponseMessage("Please select at least one grade before submitting");
        return;
      }

      const gradesData = gradedCourses.map(course => ({
        user_id: user?.currentuser?.userId,
        course_id: course.course_id,
        semester: semester,
        grade_letter: course.grade,
        grade_point: calculateGradePoint(course.grade),
        academic_year: year
      }));

      const responses = await Promise.all(
        gradesData.map(grade =>
          basepath.post("/grade", grade)
        )
      );

      const allSuccess = responses.every(response => response.status === 200);

      if (allSuccess) {
        setResponseMessage("Grades submitted successfully!");
        setCourses(courses.map(course => ({ ...course, grade: '' })));
      } else {
        setResponseMessage("Some grades failed to submit. Please try again.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setResponseMessage("Error submitting grades. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-cyan-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-500 to-cyan-500 p-6 text-white">
          <h2 className="text-2xl font-bold">Semester Grade Entry</h2>
          <p className="mt-1 opacity-90">Enter your grades for each course below</p>
        </div>

        <div className="p-6 sm:p-8">
          {responseMessage && (
            <div className={`mb-4 p-3 rounded-lg ${
              responseMessage.includes("success")
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}>
              {responseMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="grid grid-cols-12 gap-4 font-medium text-indigo-700 border-b-2 border-indigo-100 pb-3">
                <div className="col-span-5 sm:col-span-6">Course</div>
                <div className="col-span-2 text-center">Code</div>
                <div className="col-span-1 text-center">Credits</div>
                <div className="col-span-2 text-center">Grade</div>
              </div>

              {courses.map((course) => (
                <div
                  key={course.course_id}
                  className="grid grid-cols-12 gap-4 items-center py-3 px-2 rounded-lg transition-all hover:shadow-sm hover:bg-indigo-50/50"
                >
                  <div className="col-span-5 sm:col-span-6">
                    <div className="font-medium text-gray-800">{course.course_name}</div>
                  </div>
                  <div className="col-span-2 text-center">
                    <span className="inline-block bg-gray-100 rounded-full px-3 py-1 text-sm font-medium text-gray-700">
                      {course.code}
                    </span>
                  </div>
                  <div className="col-span-1 text-center font-medium text-gray-700">
                    {course.credits}
                  </div>
                  <div className="col-span-2">
                    <select
                      value={course.grade}
                      onChange={(e) => handleGradeChange(course.course_id, e.target.value)}
                      className="w-full border-2 border-gray-200 rounded-lg py-1.5 px-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                    >
                      <option value="">Select</option>
                      <option value="A">A</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B">B</option>
                      <option value="B-">B-</option>
                      <option value="C+">C+</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                      <option value="F">F</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setCourses(courses.map(course => ({ ...course, grade: '' })))}
                  className="px-5 py-2.5 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all hover:shadow-md"
                >
                  Clear All
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all hover:shadow-md"
                >
                  Submit Grades
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default GradeInputForm;
