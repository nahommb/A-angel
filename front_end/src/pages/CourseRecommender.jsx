import React, { useState, useEffect } from "react";
import basepath from "@/components/Url"; // Assuming this is your configured axios instance
import { motion } from "framer-motion";
import { BookOpen, Search, Link2, Lightbulb, ChevronDown } from "lucide-react";

const CourseRecommender = () => {
  const [selectedCourseName, setSelectedCourseName] = useState(""); // Changed from courseName
  const [allAvailableCourses, setAllAvailableCourses] = useState([]); // To store courses for the dropdown
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [apiSuggestedCourses, setApiSuggestedCourses] = useState([]); // Courses suggested by API if input not found

  // Fetch all available courses for the dropdown on component mount
  useEffect(() => {
    const fetchCoursesForDropdown = async () => {
      try {
        const response = await basepath.get("/course"); // Your endpoint for all courses
        if (response.data && Array.isArray(response.data)) {
          // Assuming response.data is an array of course objects, e.g., [{ course_id: 1, course_name: "Java" }, ...]
          // Or if it's just an array of strings: ["Java", "Python"]
          // We'll extract just the names for the dropdown
          const courseNames = response.data.map(course => course.course_name || course).sort();
          setAllAvailableCourses(courseNames);
          if (courseNames.length > 0) {
            // setSelectedCourseName(courseNames[0]); // Optionally pre-select the first course
          }
        } else {
          setError("Could not load available courses for selection.");
        }
      } catch (err) {
        console.error("Error fetching courses for dropdown:", err);
        setError("Failed to load course list. Please try refreshing.");
      }
    };

    fetchCoursesForDropdown();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedCourseName.trim()) {
      setError("Please select a course.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setRecommendations([]);
      setApiSuggestedCourses([]);

      const response = await basepath.post("/ml/resource-recommendation", {
        courseName: selectedCourseName, // Send the selected course name
      });

      if (response.data.error) {
        setError(response.data.error);
        if (response.data.available_courses) {
          setApiSuggestedCourses(response.data.available_courses);
        }
      } else {
        setRecommendations(response.data.recommendations || []);
      }
    } catch (err) {
      console.error("Recommendation API error:", err.response ? err.response.data : err.message);
      setError(err.response?.data?.error || "Failed to fetch recommendations. Please try again.");
       if (err.response?.data?.available_courses) {
          setApiSuggestedCourses(err.response.data.available_courses);
        }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto my-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-white to-gray-50 shadow-xl border border-gray-100"
    >
      <div className="flex items-center gap-3 mb-6">
        <BookOpen className="w-8 h-8 text-indigo-600" />
        <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Smart Course Resource Finder
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-8">
        <div className="relative">
          {/* Select Dropdown */}
          <select
            value={selectedCourseName}
            onChange={(e) => setSelectedCourseName(e.target.value)}
            className="block w-full pl-3 pr-10 py-3 border border-gray-300 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-lg appearance-none"
            disabled={allAvailableCourses.length === 0} // Disable if courses haven't loaded
          >
            <option value="" disabled>
              -- Select a Course --
            </option>
            {allAvailableCourses.map((course, idx) => (
              <option key={idx} value={course}>
                {course}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <ChevronDown className="h-5 w-5 text-gray-400" />
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading || !selectedCourseName}
          className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-lg font-medium shadow-md transition-all ${
            loading || !selectedCourseName
              ? "bg-indigo-400 cursor-not-allowed opacity-70"
              : "bg-indigo-600 hover:bg-indigo-700"
          } text-white`}
        >
          {loading ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Finding Resources...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Find Optimal Resources
            </>
          )}
        </motion.button>
      </form>

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 mb-6 rounded-lg bg-red-50 border border-red-200 text-red-600 flex flex-col gap-3"
        >
          <div className="flex items-start gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.707-4.293a1 1 0 001.414-1.414L10 10.586l.293-.293a1 1 0 00-1.414-1.414L10 9.172l-.293-.293a1 1 0 00-1.414 1.414L8.586 10l-.293.293a1 1 0 101.414 1.414L10 11.414l.293.293a1 1 0 001.414-1.414L11.414 10l.293-.293a1 1 0 00-1.414-1.414L10 8.586l-.707.707zM10 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>

          {apiSuggestedCourses.length > 0 && (
            <div className="mt-3 max-h-64 overflow-y-auto bg-white p-3 border border-gray-200 rounded-md shadow-sm text-sm">
              <strong className="block mb-2 text-gray-700">Did you mean one of these? (Available courses)</strong>
              <ul className="list-disc pl-5 space-y-1">
                {apiSuggestedCourses.map((course, idx) => (
                  <li key={idx} className="text-gray-600">{course}</li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      )}

      {recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="w-6 h-6 text-amber-500" />
            <h3 className="text-2xl font-bold text-gray-800">Personalized Learning Plan for <span className="text-indigo-600">{selectedCourseName}</span></h3>
          </div>

          <div className="grid gap-6">
            {recommendations.map((rec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-3">
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">{rec.strategy}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{rec.notes}</p>
                  </div>
                  {rec.channel && (
                    <a
                      href={rec.channel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors text-sm font-medium"
                    >
                      <Link2 className="w-4 h-4" />
                      Visit Resource
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default CourseRecommender;