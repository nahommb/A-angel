import React, { useState } from "react";

const SuggestStrategyForm = () => {
  const [formData, setFormData] = useState({
    course: '',
    strategy: '',
    resource: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Suggested:", formData);
    // TODO: Submit to backend
  };

  // Dummy courses
  const courses = [
    { code: "CS101", name: "Intro to Programming" },
    { code: "MATH201", name: "Calculus II" },
    { code: "ENG105", name: "Academic Writing" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 py-10 px-4 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white rounded-xl shadow-xl p-8 space-y-6"
      >
        <div>
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">
            📘 Suggest Learning Strategy
          </h2>
          <p className="text-sm text-gray-500 text-center">
            Help others learn better by sharing your approach.
          </p>
        </div>

        {/* Select course */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Course
          </label>
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-indigo-400 focus:border-indigo-400"
          >
            <option value="">-- Choose a course --</option>
            {courses.map((course) => (
              <option key={course.code} value={course.code}>
                {course.code} - {course.name}
              </option>
            ))}
          </select>
        </div>

        {/* Learning strategy */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Learning Strategy
          </label>
          <textarea
            name="strategy"
            rows="4"
            required
            placeholder="Explain how you approached learning this course..."
            value={formData.strategy}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-indigo-400 focus:border-indigo-400"
          ></textarea>
        </div>

        {/* Resource link */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Resource Link (optional)
          </label>
          <input
            type="url"
            name="resource"
            placeholder="e.g. https://youtube.com/..."
            value={formData.resource}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-indigo-400 focus:border-indigo-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 px-4 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Submit Strategy
        </button>
      </form>
    </div>
  );
};

export default SuggestStrategyForm;
