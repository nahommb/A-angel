import basepath from '@/components/Url';
import React, { useState } from 'react'

function AdminAddDepartment() {
     const [formData, setFormData] = useState({
            departmentName: '',
            departmentCode: '',
            description: '',
            requiredSkills: '',
           careerProspects:""
          });
        const [responseMessage, setResponseMessage] = useState("");
          const handleChange = (e) => {
            const { name, value } = e.target;
            setFormData(prev => ({
              ...prev,
              [name]: value
            }));
          };
        
          const handleSubmit =async (e) => {
            e.preventDefault();
           try{
            const response = await basepath.post("/department", formData);
            setResponseMessage(response.data.message);
           }
           catch(err){
            console.log(err);
            setResponseMessage(err.response?.data?.message || "Something went wrong.");}
                 };
  return (
    <div>
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
      <div className="p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">department Information</h2>
          <p className="mt-2 text-sm text-gray-600">Please fill in the course details</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Course Name */}
            <div className="sm:col-span-2">
              <label htmlFor="departmentName" className="block text-sm font-medium text-gray-700">
                department Name
              </label>
              <input
                type="text"
                name="departmentName"
                id="departmentName"
                value={formData.departmentName}
                onChange={handleChange}
                className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:border-2 sm:text-sm"
                placeholder="Introduction to Computer Science"
                required
              />
            </div>

            {/* Course Code */}
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-gray-700">
                department Code
              </label>
              <input
                type="text"
                name="departmentCode"
                id="code"
                value={formData.departmentCode}
                onChange={handleChange}
                className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm focus:border-2"
                placeholder="CS101"
                required
              />
            </div>
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-gray-700">
                department description
              </label>
              <input
                type="text"
                name="description"
                id="code"
                value={formData.description}
                onChange={handleChange}
                className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm focus:border-2"
                placeholder="enter description"
                required
              />
            </div>
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-gray-700">
                required skills
              </label>
              <input
                type="text"
                name="requiredSkills"
                id="code"
                value={formData.requiredSkills}  
                onChange={handleChange}
                className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm focus:border-2"
                placeholder="CS101"
                required
              />
            </div>
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-gray-700">
                career prospects
              </label>
              <input
                type="text"
                name="careerProspects"
                id="careerProspects"
                value={formData.careerProspects}  
                onChange={handleChange}
                className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm focus:border-2"
                placeholder="CS101"
                required
              />
            </div>

            {/* Department */}
            

            {/* Year */}
          
            {/* Semester */}
                      </div>

          <div>
            <button
              type="submit"
              className="w-1/2 mx-auto flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out focus:border-2"
            >
              Submit 
            </button>
            <p className=' text-center text-green-500 p-5'>{responseMessage}</p>
          </div>
        </form>
      </div>
    </div>
  </div>
    </div>
  )
}

export default AdminAddDepartment