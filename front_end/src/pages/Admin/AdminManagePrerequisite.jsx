import React, { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import basepath from "@/components/Url";
import EditPrerequisite from "@/components/EditPrerequisite";

const AdminManagePrerequisites = () => {
  const [prerequisites, setPrerequisites] = useState([]);
 const [openUpdatePrerequisite,setOpenUpdatePrerequisite]=useState(false)
 const [selectedCourse,setSelectedCourse]=useState(null)
  useEffect(() => {
    // TODO: Replace this with API call
      const fetchPrerequisites = async () => {
        try{
          const response =await basepath.get("/prerequisite")
          setPrerequisites(response.data);
          console.log(response.data);
        }
        catch(err){
          console.log(err);
        }
      }
      fetchPrerequisites();
  }, []);

  // const handleEdit = (id) => {
  //   // TODO: Handle edit (show modal or navigate)
  //   alert(`Edit prerequisite #${id}`);
  // };

  //hande delete
  const handleDelete = async (prerequisite_id) => {
    try {
      const response = await basepath.delete(`/prerequisite/${prerequisite_id}`);
      console.log(response);
      setPrerequisites(prerequisites.filter(item => item.prerequisite_id !== prerequisite_id));
    } catch (error) {
      console.error("Error deleting prerequisite:", error);
    }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
    <h1 className="text-3xl font-bold mb-6 text-gray-800">Manage prerequiste</h1>
    <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
      <table className="min-w-full text-left text-gray-700">
        <thead className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <tr>
            <th className="px-6 py-4 font-semibold">course name</th>
            <th className="px-6 py-4 font-semibold">course code</th>
            <th className="px-6 py-4 font-semibold">required course name</th>
            <th className="px-6 py-4 font-semibold">required course code</th>
            <th className="px-6 py-4 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {prerequisites.map((item) => (
            <tr key={item.prerequisite_id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 font-medium text-gray-800">{item.course_name}</td>
              <td className="px-6 py-4 text-gray-600">{item.course_code}</td>
              <td className="px-6 py-4 capitalize text-gray-600">{item.required_course_name }</td>
              <td className="px-6 py-4 capitalize text-gray-600">{item.required_course_code }</td>
            
              <td className="px-6 py-4">
                <div className="flex gap-3 items-center">
                  <button 
                    onClick={() => {setOpenUpdatePrerequisite(true); setSelectedCourse(item)}}
                    className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
                    aria-label="Edit user"
                  >
                    <Pencil size={18} />
                  </button>
                  <button 
                    className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
                    aria-label="Delete user"
                    onClick={() => handleDelete(item.prerequisite_id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Enhanced Popup Modal */}
    {openUpdatePrerequisite && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">
          <button 
            onClick={() => setOpenUpdatePrerequisite(false)}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close modal"
          >
            <X size={24} className="text-gray-500" />
          </button>
          <div className="p-6">
            <EditPrerequisite course={selectedCourse} onClose={() => setOpenUpdatePrerequisite(false)} />
          </div>
        </div>
      </div>
    )}
  </div>
  );
};

export default AdminManagePrerequisites;