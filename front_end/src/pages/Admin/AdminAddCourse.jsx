import basepath from '@/components/Url';
import React, { useState, useEffect } from 'react';

function AdminAddCourse() {
  const [formData, setFormData] = useState({
    courseName: '',
    code: '',
    credit: '',
    departmentId: '',
    year: '',
    semester: ''
  });

  const [excelFile, setExcelFile] = useState(null);
  const [responseMessage, setResponseMessage] = useState("");
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await basepath.get("/department");
        setDepartments(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching departments:", error);
      }
    };
    fetchDepartments();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
      
    }));
    setResponseMessage("")
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await basepath.post("/course", formData);
      setResponseMessage(response.data.message);
      console.log(response);
      
    } catch (error) {
      setResponseMessage(error.response?.data?.message || "Something went wrong.");
    }
  };

  const handleFileChange = (e) => {
    setExcelFile(e.target.files[0]);
  };

  const handleExcelUpload = async (e) => {
    e.preventDefault();
    if (!excelFile) {
      alert("Please select an Excel file first.");
      return;
    }

    const formData = new FormData();
    formData.append("excel", excelFile);

    try {
      const response = await basepath.post("/course/upload", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log(response);
      setResponseMessage(response.data.message);
    } catch (error) {
      console.error(error);
      setResponseMessage("Error uploading Excel file.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900">Course Information</h2>
            <p className="mt-2 text-sm text-gray-600">Please fill in the course details or upload Excel</p>
          </div>

          {/* Course Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

              {/* Course Name */}
              <div className="sm:col-span-2">
                <label htmlFor="courseName" className="block text-sm font-medium text-gray-700">Course Name</label>
                <input
                  type="text"
                  name="courseName"
                  value={formData.courseName}
                  onChange={handleChange}
                  className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                  placeholder="Introduction to Computer Science"
                  required
                />
              </div>

              {/* Course Code */}
              <div>
                <label htmlFor="code" className="block text-sm font-medium text-gray-700">Course Code</label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                  placeholder="CS101"
                  required
                />
              </div>

              {/* Credit Hours */}
              <div>
                <label htmlFor="credit" className="block text-sm font-medium text-gray-700">Credit Hours</label>
                <select
                  name="credit"
                  value={formData.credit}
                  onChange={handleChange}
                  className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                  required
                >
                  <option value="">Select credit</option>
                  {[1, 2, 3, 4, 5].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Department */}
              <div>
                <label htmlFor="departmentId" className="block text-sm font-medium text-gray-700">Department</label>
                <select
                  name="departmentId"
                  value={formData.departmentId}
                  onChange={handleChange}
                  className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                  required
                >
                  <option value="">Select department</option>
                  {departments.map(dept => (
                    <option key={dept.department_id} value={dept.department_id}>
                      {dept.department_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Year */}
              <div>
                <label htmlFor="year" className="block text-sm font-medium text-gray-700">Year</label>
                <select
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                  required
                >
                  <option value="">Select year</option>
                  <option value="1">First Year</option>
                  <option value="2">Second Year</option>
                  <option value="3">Third Year</option>
                  <option value="4">Fourth Year</option>
                  <option value="5">Fifth Year</option>
                </select>
              </div>

              {/* Semester */}
              <div>
                <label htmlFor="semester" className="block text-sm font-medium text-gray-700">Semester</label>
                <select
                  name="semester"
                  value={formData.semester}
                  onChange={handleChange}
                  className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                  required
                >
                  <option value="">Select semester</option>
                  <option value="1">Semester 1</option>
                  <option value="2">Semester 2</option>
                  
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
              >
                Submit Course
              </button>
            </div>
          </form>

          {/* File Upload */}
          <div className="mt-8">
            <label htmlFor="excelUpload" className="block text-sm font-medium text-gray-700 mb-2">
              Upload Excel File (Course list)
            </label>
            <input
              type="file"
              accept=".xlsx, .xls"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
            <button
              onClick={handleExcelUpload}
              className="mt-4 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
            >
              Upload Excel
            </button>
          </div>

          {responseMessage && (
            <p className="mt-4 text-center text-sm text-green-600">{responseMessage}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminAddCourse;
