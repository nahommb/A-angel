import React, { useState } from "react";

function Inputgrades() {
    const [courses, setCourses] = useState([
        { course: "", grade: "" },
      ]);
    
      const handleAdd = () => {
        setCourses([...courses, { course: "", grade: "" }]);
      };
          const handleChange = (index, field, value) => {
        const newCourses = [...courses];
        newCourses[index][field] = value;
        setCourses(newCourses);
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitted grades:", courses);
      };
	return (
		<>
	<div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-md rounded-lg w-full max-w-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Enter Your Grades</h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {courses.map((entry, index) => (
            <div key={index} className="space-y-2">
                
              <input
                type="text"
                value={entry.grade}
                onChange={(e) => handleChange(index, "grade", e.target.value)}
                placeholder="coursename"
                className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
                required
              />
              <select
                value={entry.course}
                onChange={(e) => handleChange(index, "course", e.target.value)}
                className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
                required
              >
                <option value="">Select grade</option>
                <option value="Math">A+</option>
                <option value="Math">A</option>
                <option value="Math">A-</option>
                <option value="Intro to Programming">B+</option>
                <option value="Intro to Programming">B</option>
                <option value="Intro to Programming">B-</option>
                <option value="Intro to Programming">C+</option>
                <option value="Intro to Programming">C</option>
                <option value="Intro to Programming">C-</option>
              </select>

            </div>
          ))}

          <button
            type="button"
            onClick={handleAdd}
            className="w-full bg-green-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-green-700 transition"
          >
            ➕ Add Another Course
          </button>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition"
          >
            📤 Submit Grades
          </button>
        </form>
      </div>
    </div>
		</>
	);
}

export default Inputgrades;
