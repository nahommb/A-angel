import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from './context/Authcontext'; // Adjust path if needed
import basepath from './Url'; // Adjust path if needed

// const DEFAULT_PROFILE_IMAGE = '/default-profile.png'; 
const BASE_URL = import.meta.env.VITE_BASE_URL;

function UserProfile() {
    const { currentuser, logout, updateUserContext } = useAuth();
  const photoUrl=currentuser?.photoUrl;
  console.log("bseurl");
console.log(BASE_URL);
console.log(photoUrl);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        idNumber: '',
        currentDepartment: '',
        currentSemester: '',
    });
    
    // This local photoUrl state is mainly for displaying the image.
    // It will be initialized from currentuser.photoUrl and updated if a new image is uploaded.
    const [displayPhotoUrl, setDisplayPhotoUrl] = useState(''); 
    const [editMode, setEditMode] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewImage, setPreviewImage] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        if (currentuser) {
            setFormData({
                firstName: currentuser.firstName || '',
                lastName: currentuser.lastName || '',
                idNumber: currentuser.idNumber || '',
                currentDepartment: currentuser.department || '', // from currentuser.department
                currentSemester: String(currentuser.currentSemester || ''),
            });
            setDisplayPhotoUrl(currentuser.photoUrl || ''); // from currentuser.photoUrl
        }
    }, [currentuser]); // This effect runs when currentuser from context changes

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                setError('Please select an image file.');
                setSelectedFile(null); setPreviewImage(''); e.target.value = null; return;
            }
            if (file.size > 5 * 1024 * 1024) { // 5MB
                setError('File is too large. Maximum 5MB allowed.');
                setSelectedFile(null); setPreviewImage(''); e.target.value = null; return;
            }
            setSelectedFile(file);
            setPreviewImage(URL.createObjectURL(file));
            setError('');
        } else {
            setSelectedFile(null); setPreviewImage('');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); setError(''); setSuccessMessage('');

        const dataToSend = new FormData();
        dataToSend.append('firstName', formData.firstName);
        dataToSend.append('lastName', formData.lastName);
        dataToSend.append('idNumber', formData.idNumber);
        dataToSend.append('currentDepartment', formData.currentDepartment);
        dataToSend.append('currentSemester', formData.currentSemester);
        
        // Send the current photoUrl (from currentuser, now in displayPhotoUrl) as existingPhotoUrl
        // This is important for the backend to know the *current* image path if it needs to delete it.
        if (currentuser && currentuser.photoUrl) { 
            dataToSend.append('existingPhotoUrl', currentuser.photoUrl);
        }
        
        if (selectedFile) {
            dataToSend.append('profilePicture', selectedFile);
        }

        try {
            const response = await basepath.put(
                `/auth/${currentuser.userId}`, dataToSend
                // Axios typically sets 'Content-Type': 'multipart/form-data' automatically for FormData
            );
            
            setSuccessMessage(response.data.message || 'Profile updated successfully!');

            if (response.data.user && updateUserContext) {
                updateUserContext(response.data.user); // This will update currentuser in context
                                                     // and trigger the useEffect above to repopulate form
                                                     // and setDisplayPhotoUrl with the new URL.
            } else if (response.data.user) { // Fallback if updateUserContext is not available/working
                 // Manually update local state if context update doesn't happen
                setFormData({
                    firstName: response.data.user.firstName || '',
                    lastName: response.data.user.lastName || '',
                    idNumber: response.data.user.idNumber || '',
                    currentDepartment: response.data.user.current_department || '', // Adjust if backend returns current_department
                    currentSemester: String(response.data.user.current_semester || ''),
                });
                setDisplayPhotoUrl(response.data.user.photo_url || ''); // Adjust if backend returns photo_url
            }

            setEditMode(false);
            setSelectedFile(null);
            setPreviewImage('');
        } catch (err) {
            console.error("Error updating profile:", err.response || err);
            setError(err.response?.data?.message || 'Failed to update profile. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { // Cleanup for preview image
        const currentPreview = previewImage;
        return () => { if (currentPreview) URL.revokeObjectURL(currentPreview); };
    }, [previewImage]);


    if (!currentuser) {
        return <div className="min-h-screen flex items-center justify-center text-gray-700">Loading user data...</div>;
    }

    return (
        // JSX remains the same as provided in the previous "full code" answer.
        // Just ensure that where you display user info, you use formData for editable fields
        // and currentuser (or derived state like displayPhotoUrl) for other parts.
        // Example for displaying name in header:
        // <h1 className="text-2xl sm:text-3xl font-bold">
        //    {formData.firstName} {formData.lastName} {/* Use formData because it's editable */}
        // </h1>
        // <p className="opacity-90 capitalize">{currentuser.role}</p>
        // <p className="opacity-90 mt-1">{formData.currentDepartment}</p> {/* Use formData */}
        
        // And for the image:
        // <img src={getFullImageUrl()} ... /> 

        // The rest of the JSX structure for form fields, display fields, buttons, etc.
        // from the previous answer is still valid.
        <div className="min-h-screen bg-gray-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white shadow-xl rounded-lg overflow-hidden"
                >
                    {/* Profile Header */}
                    <div className="bg-gradient-to-r from-indigo-600 to-blue-700 px-6 py-8 text-white">
                        <div className="flex flex-col sm:flex-row items-center">
                            <div className="relative mb-4 sm:mb-0 sm:mr-6">
                                <img 
                                    src={`http://localhost:5000/uploads/${photoUrl}`}
                                    alt="Profile"
                                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-indigo-300 object-cover shadow-lg"
                                    onError={(e) => { e.target.onerror = null; e.target.src=DEFAULT_PROFILE_IMAGE }}
                                />
                                {editMode && (
                                    <label htmlFor="profilePictureInput" className="absolute -bottom-1 -right-1 bg-white rounded-full p-2 shadow-md cursor-pointer hover:bg-gray-100 transition-colors">
                                        <input 
                                            id="profilePictureInput"
                                            type="file" 
                                            className="hidden" 
                                            accept="image/*"
                                            onChange={handleFileChange}
                                        />
                                        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </label>
                                )}
                            </div>
                            <div className="text-center sm:text-left">
                                <h1 className="text-2xl sm:text-3xl font-bold">
                                    {formData.firstName} {formData.lastName}
                                </h1>
                                <p className="opacity-90 capitalize">{currentuser.role}</p>
                                <p className="opacity-90 mt-1">{formData.currentDepartment}</p>
                            </div>
                        </div>
                    </div>

                    {/* Profile Content */}
                    <div className="px-6 py-8">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="mb-6 p-3 bg-red-100 text-red-700 border border-red-300 rounded-lg text-sm"
                            >
                                {error}
                            </motion.div>
                        )}
                        {successMessage && !editMode && (
                             <motion.div
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="mb-6 p-3 bg-green-100 text-green-700 border border-green-300 rounded-lg text-sm"
                            >
                                {successMessage}
                            </motion.div>
                        )}

                        {editMode ? (
                            <form onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-8">
                                    <div>
                                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                        <input id="firstName" type="text" name="firstName" value={formData.firstName} onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" required />
                                    </div>
                                    <div>
                                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                        <input id="lastName" type="text" name="lastName" value={formData.lastName} onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" required />
                                    </div>
                                    <div>
                                        <label htmlFor="idNumber" className="block text-sm font-medium text-gray-700 mb-1">ID Number</label>
                                        <input id="idNumber" type="text" name="idNumber" value={formData.idNumber} onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" required />
                                    </div>
                                    <div>
                <label htmlFor="semester" className="block text-sm font-medium text-gray-700">department</label>
                <select
                  name="currentDepartment"
                  value={formData.currentDepartment}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  required
                >
                  <option value="">Select department</option>
                  <option value="freshman">freshman</option>
                  <option value="software">software</option>
                  <option value="computerscience">computerscience</option>
                  <option value="informationtechnology">informationtechnology</option>
                </select>
              </div>
                                    
                                    {/* <div className="md:col-span-2">
                                        <label htmlFor="currentSemester" className="block text-sm font-medium text-gray-700 mb-1">Current Semester</label>
                                        <select id="currentSemester" name="currentSemester" value={formData.currentSemester} onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" required >
                                            <option value="">Select Semester</option>
                                            {[...Array(12).keys()].map(i => (
                                                <option key={i + 1} value={String(i + 1)}>Semester {i + 1}</option>
                                            ))}
                                        </select>
                                    </div> */}
                                </div>

                                <div className="flex justify-end space-x-3">
                                    <button type="button" onClick={() => { setEditMode(false); setPreviewImage(''); setError(''); setSuccessMessage(''); setSelectedFile(null); /* Reset form if needed */ }}
                                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                        disabled={loading} >
                                        Cancel
                                    </button>
                                    <button type="submit"
                                        className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                                        disabled={loading} >
                                        {loading ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div>
                                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 mb-8">
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">First Name</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{formData.firstName}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Last Name</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{formData.lastName}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">ID Number</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{formData.idNumber}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Department</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{formData.currentDepartment}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Current Semester</dt>
                                        <dd className="mt-1 text-sm text-gray-900">Semester {formData.currentSemester}</dd>
                                    </div>
                                </dl>

                                <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3">
                                    <button onClick={() => logout()}
                                        className="w-full sm:w-auto px-4 py-2 border border-red-300 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500" >
                                        Logout
                                    </button>
                                    <button onClick={() => { setEditMode(true); setError(''); setSuccessMessage(''); }}
                                        className="w-full sm:w-auto px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" >
                                        Edit Profile
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default UserProfile;