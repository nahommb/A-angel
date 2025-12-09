import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import basepath from './Url';

function EditPrerequisite({ course, onClose }) {
  const [courses, setCourses] = useState([]);
  const [responseMessage, setResponseMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    courseId: course?.course_id || '',
    requiredCourseId: course?.required_course_id || '',
    minimumGrade: course?.minimum_grade || 'C'
  });

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await basepath.get("/course");
        setCourses(response.data);
      } catch (err) {
        console.error("Error fetching courses:", err);
        setResponseMessage('Failed to fetch courses');
      }
    };
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setResponseMessage('');

    // Validate that course and prerequisite are different
    if (formData.courseId === formData.requiredCourseId) {
      setResponseMessage('Course cannot be a prerequisite for itself');
      setIsLoading(false);
      return;
    }

    try {
      const response = await basepath.post("/prerequisite", {
        course_id: formData.courseId,
        required_course_id: formData.requiredCourseId,
        minimum_grade: formData.minimumGrade
      });

      if (response.status === 200 || response.status === 201) {
        setResponseMessage('Prerequisite updated successfully!');
        setTimeout(() => {
          onClose(true); // Pass true to indicate success
        }, 1500);
      }
    } catch (err) {
      console.error("Error updating prerequisite:", err);
      setResponseMessage(err.response?.data?.message || 'Failed to update prerequisite');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">Edit Prerequisite</h3>
        <button 
          onClick={() => onClose(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          <X size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="courseId" className="block text-sm font-medium text-gray-700 mb-1">
            Course
          </label>
          <select
            name="courseId"
            id="courseId"
            value={formData.courseId}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
          >
            <option value="">Select course</option>
            {courses.map(course => (
              <option key={course.course_id} value={course.course_id}>
                {course.course_name} ({course.course_code})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="requiredCourseId" className="block text-sm font-medium text-gray-700 mb-1">
            Required Course (Prerequisite)
          </label>
          <select
            name="requiredCourseId"
            id="requiredCourseId"
            value={formData.requiredCourseId}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
          >
            <option value="">Select prerequisite course</option>
            {courses.map(course => (
              <option key={course.course_id} value={course.course_id}>
                {course.course_name} ({course.course_code})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="minimumGrade" className="block text-sm font-medium text-gray-700 mb-1">
            Minimum Required Grade
          </label>
          <select
            name="minimumGrade"
            id="minimumGrade"
            value={formData.minimumGrade}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>
        </div>

        {responseMessage && (
          <p className={`text-sm ${responseMessage.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
            {responseMessage}
          </p>
        )}

        <div className="pt-4 flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => onClose(false)}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors flex items-center"
            disabled={isLoading}
          >
            {isLoading ? (
              'Saving...'
            ) : (
              <>
                <Check className="mr-2 h-4 w-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPrerequisite;