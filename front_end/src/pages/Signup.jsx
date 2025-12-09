import basepath from "@/components/Url"; // Assuming basepath is your configured Axios instance
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

function Signup() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    password: "",
    idNumber: "",
    currentDepartment: "",
    currentSemester: "",
  });
  const [profilePicture, setProfilePicture] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [responseMessage, setResponseMessage] = useState("");
  const [isError, setIsError] = useState(false);


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    console.log(formData);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Basic client-side validation for file type (optional, backend also validates)
      if (!file.type.startsWith('image/')) {
        setResponseMessage("Please select an image file.");
        setIsError(true);
        setProfilePicture(null);
        setImagePreview("");
        e.target.value = null; // Reset file input
        return;
      }
      // Basic client-side validation for file size (optional)
      if (file.size > 5 * 1024 * 1024) { // 5MB
        setResponseMessage("File is too large. Maximum 5MB allowed.");
        setIsError(true);
        setProfilePicture(null);
        setImagePreview("");
        e.target.value = null; // Reset file input
        return;
      }
      setProfilePicture(file);
      setImagePreview(URL.createObjectURL(file));
      setResponseMessage(""); // Clear previous error messages
      setIsError(false);
    } else {
      setProfilePicture(null);
      setImagePreview("");
    }
  };

  const upload = async () => {
    if (!profilePicture) {
      return null; // No file to upload
    }
    try {
      const formdata = new FormData();
      // Key MUST BE 'profilePicture' to match multer middleware on backend
      formdata.append("profilePicture", profilePicture); 
      const response = await basepath.post("/auth/upload", formdata);
      
      console.log("upload photo response data:", response.data);
      // Backend's /upload should return just the filename string
      if (typeof response.data === 'string' && response.data.length > 0) {
        return response.data;
      } else {
        console.error("Upload did not return a valid filename string:", response.data);
        throw new Error("File upload succeeded but did not return a valid filename.");
      }
    } catch (err) {
      console.error("Error in upload() function:", err.response ? err.response.data : err.message);
      // Set response message from upload error
      setResponseMessage(err.response?.data?.message || "Photo upload failed.");
      setIsError(true);
      throw err; 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResponseMessage("");
    setIsError(false);

    try {
      let uploadedFileName = null;
      if (profilePicture) {
        uploadedFileName = await upload(); // This will throw if upload fails, caught below
      }

      // Prepare data for registration, including the filename (which can be null)
      const registrationData = {
        formData: formData, // Backend expects formData nested object
        uploadedFileName: uploadedFileName 
      };
      
      const response = await basepath.post("/auth/register", registrationData);
      
      setResponseMessage(response.data.message || "Registration successful!");
      setIsError(false); // Explicitly set false on success
      setFormData({
        firstName: "", lastName: "", password: "", idNumber: "",
        currentDepartment: "", currentSemester: "",
      });
      setProfilePicture(null);
      setImagePreview("");
      // Clear file input visually
      const fileInput = document.getElementById('profilePictureFile');
      if (fileInput) fileInput.value = null;

      console.log("Registration response:", response);

    } catch (err) {
      console.error("Error during registration submit:", err);
      // If error is from Axios, err.response.data.message might exist
      // If error is from upload() rethrow, it might already have a message set
      if (!responseMessage) { // Only set if upload() didn't already set one
        setResponseMessage(err.response?.data?.message || "Registration failed. Please try again.");
      }
      setIsError(true);
    }
  };

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row w-full max-w-6xl bg-white rounded-2xl overflow-hidden shadow-2xl"
      >
        {/* Left Side - Description */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-indigo-600 to-blue-800 text-white p-8 md:p-12 flex flex-col justify-center">
           <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Join Our Community!</h1>
            <p className="text-blue-100 mb-6 text-lg">
              Create an account to unlock personalized features and access all our educational resources.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="bg-blue-500/20 p-2 rounded-full mr-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                  </svg>
                </div>
                <span>Connect with students and faculty</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-500/20 p-2 rounded-full mr-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <span>Track your academic progress</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-500/20 p-2 rounded-full mr-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
                <span>Access department-specific resources</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Signup Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
            <p className="text-gray-600">Fill in your details to get started</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {responseMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`px-4 py-3 rounded relative ${
                  isError
                    ? "bg-red-100 border border-red-400 text-red-700"
                    : "bg-green-100 border border-green-400 text-green-700"
                }`}
              >
                {responseMessage}
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text" name="firstName" id="firstName" value={formData.firstName}
                  onChange={handleChange} required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
                  placeholder="First Name"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text" name="lastName" id="lastName" value={formData.lastName}
                  onChange={handleChange} required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
                  placeholder="Last Name"
                />
              </div>
            </div>

            <div>
              <label htmlFor="idNumber" className="block text-sm font-medium text-gray-700 mb-1">
                ID Number
              </label>
              <input
                type="text" name="idNumber" id="idNumber" value={formData.idNumber}
                onChange={handleChange} required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
                placeholder="Student/Staff ID"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                <label htmlFor="semester" className="block text-sm font-medium text-gray-700">department</label>
                <select
                  name="currentDepartment"
                  value={formData.currentDepartment}
                  onChange={handleChange}
                  className="mt-1 block w-full border-2 border-indigo-400 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                  required
                >
                  <option value="">Select department</option>
                  <option value="freshman">freshman</option>
                  <option value="software">software</option>
                  <option value="computerscience">computerscience</option>
                  <option value="informationtechnology">informationtechnology</option>
                </select>
              </div>
               <div>
                <label htmlFor="currentSemester" className="block text-sm font-medium text-gray-700 mb-1">
                  Current Semester
                </label>
                <input
                  type="number" name="currentSemester" id="currentSemester" value={formData.currentSemester}
                  onChange={handleChange} required min="1" max="12"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
                  placeholder="e.g., 3"
                />
              </div> 
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password" name="password" id="password" value={formData.password}
                onChange={handleChange} required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
                placeholder="Create Password"
              />
              <p className="text-xs text-gray-500 mt-1">Use 8 or more characters with a mix of letters, numbers & symbols</p>
            </div>

            <div>
              <label htmlFor="profilePictureFile" className="block text-sm font-medium text-gray-700 mb-1">
                Profile Picture (Optional)
              </label>
              <input
                type="file"
                name="profilePictureFile" 
                id="profilePictureFile"
                onChange={handleFileChange}
                accept="image/*"
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
              />
              {imagePreview && (
                <div className="mt-2">
                  <img src={imagePreview} alt="Profile Preview" className="h-24 w-24 rounded-full object-cover" />
                </div>
              )}
            </div>

            {/* <div className="flex items-center">
              <input
                id="terms" name="terms" type="checkbox" required
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                I agree to the <a href="#" className="text-indigo-600 hover:text-indigo-500">Terms</a> and <a href="#" className="text-indigo-600 hover:text-indigo-500">Privacy Policy</a>
              </label>
            </div> */}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition duration-300"
            >
              Create Account
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <a href="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Signup;