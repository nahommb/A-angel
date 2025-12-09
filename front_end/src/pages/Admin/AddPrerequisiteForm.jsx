import basepath from '@/components/Url';
import React, { useState, useEffect } from 'react';
import { PlusCircle, Save } from 'lucide-react'; // Optional: for icons

const AddPrerequisiteForm = () => {
  const [formData, setFormData] = useState({
    courseId: '',             // The course that *has* the prerequisite
    requiredCourseId: '',     // The course that *is* the prerequisite
    minimumGrade: ''
  });

  const [allCourses, setAllCourses] = useState([]); // To store all fetched courses
  const [departments, setDepartments] = useState([]);
  
  const [selectedDeptForCourse, setSelectedDeptForCourse] = useState(''); // Dept for 'courseId'
  const [selectedDeptForRequiredCourse, setSelectedDeptForRequiredCourse] = useState(''); // Dept for 'requiredCourseId'

  const [coursesForSelectedDept, setCoursesForSelectedDept] = useState([]);
  const [requiredCoursesForSelectedDept, setRequiredCoursesForSelectedDept] = useState([]);
  
  const [responseMessage, setResponseMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch all departments
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        setLoading(true);
        const response = await basepath.get("/department"); // Assuming endpoint is /department
        setDepartments(response.data || []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching departments:", err);
        setError("Failed to load departments.");
        setLoading(false);
      }
    };
    fetchDepartments();
  }, []);

  // Fetch all courses once
  useEffect(() => {
    const fetchAllCourses = async () => {
      try {
        setLoading(true);
        const response = await basepath.get("/course");
        setAllCourses(response.data || []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching courses:", err);
        setError("Failed to load courses.");
        setLoading(false);
      }
    };
    fetchAllCourses();
  }, []);

  // Effect to filter courses when 'selectedDeptForCourse' changes
  useEffect(() => {
    if (selectedDeptForCourse && allCourses.length > 0) {
      const filtered = allCourses.filter(
        (course) => String(course.department_id) === String(selectedDeptForCourse)
      );
      setCoursesForSelectedDept(filtered);
      // Reset selected course if department changes
      if (!filtered.find(c => String(c.course_id) === String(formData.courseId))) {
        setFormData(prev => ({ ...prev, courseId: '' }));
      }
    } else {
      setCoursesForSelectedDept([]);
      setFormData(prev => ({ ...prev, courseId: '' }));
    }
  }, [selectedDeptForCourse, allCourses, formData.courseId]);

  // Effect to filter required courses when 'selectedDeptForRequiredCourse' changes
  useEffect(() => {
    if (selectedDeptForRequiredCourse && allCourses.length > 0) {
      const filtered = allCourses.filter(
        (course) => String(course.department_id) === String(selectedDeptForRequiredCourse)
      );
      setRequiredCoursesForSelectedDept(filtered);
       // Reset selected required course if department changes
       if (!filtered.find(c => String(c.course_id) === String(formData.requiredCourseId))) {
        setFormData(prev => ({ ...prev, requiredCourseId: '' }));
      }
    } else {
      setRequiredCoursesForSelectedDept([]);
      setFormData(prev => ({ ...prev, requiredCourseId: '' }));
    }
  }, [selectedDeptForRequiredCourse, allCourses, formData.requiredCourseId]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setResponseMessage("");
    setError("");

    if (name === "selectedDeptForCourse") {
      setSelectedDeptForCourse(value);
      // Do not reset courseId here, useEffect will handle it
    } else if (name === "selectedDeptForRequiredCourse") {
      setSelectedDeptForRequiredCourse(value);
      // Do not reset requiredCourseId here, useEffect will handle it
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResponseMessage("");

    if (!formData.courseId || !formData.requiredCourseId || !formData.minimumGrade) {
        setError("All fields are required.");
        return;
    }

    if (formData.courseId === formData.requiredCourseId) {
        setError("A course cannot be a prerequisite for itself.");
        return;
    }
    setLoading(true);
    try {
      const payload = {
        course_id: parseInt(formData.courseId, 10),
        prerequisite_course_id: parseInt(formData.requiredCourseId, 10),
        minimum_grade: formData.minimumGrade
      };
      const response = await basepath.post("/prerequisite", payload); // Ensure backend expects these keys
      setResponseMessage(response.data.message || "Prerequisite added successfully!");
      // Reset form
      setFormData({ courseId: '', requiredCourseId: '', minimumGrade: '' });
      setSelectedDeptForCourse('');
      setSelectedDeptForRequiredCourse('');
      setCoursesForSelectedDept([]);
      setRequiredCoursesForSelectedDept([]);
    } catch (error) {
      console.error("Error submitting prerequisite:", error);
      setError(error.response?.data?.message || "Something went wrong. Could not add prerequisite.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-2xl p-8 mt-10 border border-gray-200">
      <div className="flex items-center justify-center mb-8">
        <PlusCircle className="w-10 h-10 text-indigo-600 mr-3" />
        <h2 className="text-3xl font-bold text-gray-800">
          Add Course Prerequisite
        </h2>
      </div>

      {responseMessage && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 border border-green-300 rounded-md text-sm">
          {responseMessage}
        </div>
      )}
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 border border-red-300 rounded-md text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Section for "Course that needs prerequisite" */}
        <fieldset className="border border-gray-300 p-6 rounded-lg">
          <legend className="text-lg font-semibold text-gray-700 px-2">
            Target Course (Needs Prerequisite)
          </legend>
          
          {/* Department for Target Course */}
          <div className="mb-6">
            <label htmlFor="selectedDeptForCourse" className="block text-sm font-medium text-gray-700 mb-1">
              Department of Target Course
            </label>
            <select
              name="selectedDeptForCourse"
              id="selectedDeptForCourse"
              value={selectedDeptForCourse}
              onChange={handleChange}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm py-2.5 px-3 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              required
            >
              <option value="">-- Select Department --</option>
              {departments.map(dept => (
                <option key={dept.department_id} value={dept.department_id}>
                  {dept.department_name}
                </option>
              ))}
            </select>
          </div>

          {/* Target Course */}
          <div>
            <label htmlFor="courseId" className="block text-sm font-medium text-gray-700 mb-1">
              Target Course Name
            </label>
            <select
              name="courseId"
              id="courseId"
              value={formData.courseId}
              onChange={handleChange}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm py-2.5 px-3 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              required
              disabled={!selectedDeptForCourse || coursesForSelectedDept.length === 0}
            >
              <option value="">-- Select Target Course --</option>
              {coursesForSelectedDept.map(course => (
                <option key={course.course_id} value={course.course_id}>
                  {course.course_code} - {course.course_name}
                </option>
              ))}
            </select>
            {!selectedDeptForCourse && <p className="text-xs text-gray-500 mt-1">Please select a department first.</p>}
            {selectedDeptForCourse && coursesForSelectedDept.length === 0 && !loading && <p className="text-xs text-red-500 mt-1">No courses found for this department.</p>}
          </div>
        </fieldset>

        {/* Section for "Required Prerequisite Course" */}
        <fieldset className="border border-gray-300 p-6 rounded-lg">
          <legend className="text-lg font-semibold text-gray-700 px-2">
            Required Prerequisite Course
          </legend>

          {/* Department for Prerequisite Course */}
           <div className="mb-6">
            <label htmlFor="selectedDeptForRequiredCourse" className="block text-sm font-medium text-gray-700 mb-1">
              Department of Prerequisite Course
            </label>
            <select
              name="selectedDeptForRequiredCourse"
              id="selectedDeptForRequiredCourse"
              value={selectedDeptForRequiredCourse}
              onChange={handleChange}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm py-2.5 px-3 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              required
            >
              <option value="">-- Select Department --</option>
              {departments.map(dept => (
                <option key={dept.department_id} value={dept.department_id}>
                  {dept.department_name}
                </option>
              ))}
            </select>
          </div>

          {/* Prerequisite Course Name */}
          <div>
            <label htmlFor="requiredCourseId" className="block text-sm font-medium text-gray-700 mb-1">
              Prerequisite Course Name
            </label>
            <select
              name="requiredCourseId"
              id="requiredCourseId"
              value={formData.requiredCourseId}
              onChange={handleChange}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm py-2.5 px-3 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              required
              disabled={!selectedDeptForRequiredCourse || requiredCoursesForSelectedDept.length === 0}
            >
              <option value="">-- Select Prerequisite Course --</option>
              {requiredCoursesForSelectedDept.map(course => (
                <option key={course.course_id} value={course.course_id}>
                  {course.course_code} - {course.course_name}
                </option>
              ))}
            </select>
            {!selectedDeptForRequiredCourse && <p className="text-xs text-gray-500 mt-1">Please select a department first.</p>}
            {selectedDeptForRequiredCourse && requiredCoursesForSelectedDept.length === 0 && !loading && <p className="text-xs text-red-500 mt-1">No courses found for this department.</p>}
          </div>
        </fieldset>
        
        {/* Minimum Grade */}
        <div className="pt-2">
          <label htmlFor="minimumGrade" className="block text-sm font-medium text-gray-700 mb-1">
            Minimum Grade Required in Prerequisite
          </label>
          <select
            name="minimumGrade"
            id="minimumGrade"
            value={formData.minimumGrade}
            onChange={handleChange}
            required
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm py-2.5 px-3 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">-- Select Minimum Grade --</option>
            <option value="A">A</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B">B</option>
            <option value="B-">B-</option>
            <option value="C+">C+</option>
            <option value="C">C</option>
            <option value="C-">C-</option>
            <option value="D">D</option>
            <option value="F">F</option>
            {/* Consider if C-, D+, D are valid passing grades for a prerequisite */}
            <option value="P">P (Pass for Pass/Fail courses)</option> 
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition shadow-md disabled:opacity-50"
        >
          <Save className="w-5 h-5 mr-2" />
          {loading ? 'Saving...' : 'Save Prerequisite'}
        </button>
      </form>
    </div>
  );
};

export default AddPrerequisiteForm;