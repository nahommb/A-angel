import React, { useEffect, useState } from "react";
import { Pencil, Trash2, X, ChevronLeft, ChevronRight } from "lucide-react";
import basepath from "@/components/Url";
import EditUser from "@/components/EditUser";

const AdminUserManagement = () => {
  const [users, setUsers] = useState([]);
  const [openUpdateUser, setOpenUpdateUser] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const usersPerPage = 6;

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await basepath.get("/auth");
        setUsers(response.data);
        setTotalPages(Math.ceil(response.data.length / usersPerPage));
      } catch (err) {
        console.error(err);
        setError("Failed to fetch users. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Get current users for pagination
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  // Handle page change
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Handle delete function
  const handleDelete = async (user_id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const response = await basepath.delete(`/auth/${user_id}`);
        if (response.status === 200) {
          setUsers(users.filter((user) => user.user_id !== user_id));
          setTotalPages(Math.ceil((users.length - 1) / usersPerPage));
          // Reset to first page if current page becomes empty
          if (currentUsers.length === 1 && currentPage > 1) {
            setCurrentPage(currentPage - 1);
          }
        }
      } catch (err) {
        console.error(err);
        setError("Failed to delete user. Please try again.");
      }
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">👥 Manage Users</h1>
      
      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading users...</div>
        ) : users.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No users found</div>
        ) : (
          <>
            <table className="min-w-full text-left text-gray-700">
              <thead className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4 font-semibold">Name</th>
                  <th className="px-6 py-4 font-semibold">Last Name</th>
                  <th className="px-6 py-4 font-semibold">Department</th>
                  <th className="px-6 py-4 font-semibold">idnumber</th>
                  <th className="px-6 py-4 font-semibold">Role</th>
                  <th className="px-6 py-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {currentUsers.map((user) => (
                  <tr key={user.user_id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-800">{user.first_name}</td>
                    <td className="px-6 py-4 text-gray-600">{user.last_name}</td>
                    <td className="px-6 py-4 capitalize text-gray-600">
                      {user.current_department || '-'}
                    </td>
                    <td className="px-6 py-4 capitalize text-gray-600">
                      {user.id_number|| '-'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        user.role === 'Admin' 
                          ? 'bg-purple-100 text-purple-800' 
                          : user.role === 'teacher'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3 items-center">
                        <button 
                          onClick={() => {setOpenUpdateUser(true); setSelectedUser(user)}}
                          className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
                          aria-label="Edit user"
                        >
                          <Pencil size={18} />
                        </button>
                        <button 
                          className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
                          aria-label="Delete user"
                          onClick={() => handleDelete(user.user_id)}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
              <div className="text-sm text-gray-600">
                Showing {indexOfFirstUser + 1} to {Math.min(indexOfLastUser, users.length)} of {users.length} users
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`p-2 rounded-lg ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'}`}
                >
                  <ChevronLeft size={20} />
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                  <button
                    key={number}
                    onClick={() => paginate(number)}
                    className={`w-10 h-10 rounded-lg ${currentPage === number ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    {number}
                  </button>
                ))}
                
                <button
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`p-2 rounded-lg ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'}`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Enhanced Popup Modal */}
      {openUpdateUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">
            <button 
              onClick={() => setOpenUpdateUser(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X size={24} className="text-gray-500" />
            </button>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Edit User</h2>
              <p className="text-gray-600 mb-6">Update user information below</p>
              <EditUser 
                user={selectedUser} 
                onClose={() => setOpenUpdateUser(false)}
                onUpdate={(updatedUser) => {
                  setUsers(users.map(user => 
                    user.user_id === updatedUser.user_id ? updatedUser : user
                  ));
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUserManagement;