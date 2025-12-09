import basepath from '@/components/Url';
import { ChevronLeft, ChevronRight, Trash2 } from 'lucide-react'
import React, { useEffect, useState } from 'react'

function AdminManageDepartments() {
    const [allDepartmens, setAllDepartments] = useState([]);
    const [filteredDepartments, setFilteredDepartments] = useState([]);
    const [displayedDepartments, setDisplayedDepartmenrts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [departmentPerPage] = useState(6);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const response = await basepath.get("/department");
                setAllDepartments(response.data);
                setFilteredDepartments(response.data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchDepartments();
    }, []);

    // useEffect(() => {
    //     const filtered = allDepartmens.filter((course) =>
    //         // course.course_name.toLowerCase().includes(searchQuery.toLowerCase())
    //     );
    //     setFilteredDepartments(filtered);
    //     setCurrentPage(1); // Reset to first page on search
    // }, [searchQuery, allDepartmens]);

    useEffect(() => {
        const indexOfLastCourse = currentPage * departmentPerPage;
        const indexOfFirstCourse = indexOfLastCourse - departmentPerPage;
        setDisplayedDepartmenrts(filteredDepartments.slice(indexOfFirstCourse, indexOfLastCourse));
    }, [filteredDepartments, currentPage, departmentPerPage]);

    const handleDelete = async (department_id) => {
        console.log("handle delete triggered");
        try {
            const response = await basepath.delete(`/department/${department_id}`);
            console.log(response);
            if (response.status === 200) {
                const updatedAllCourses = allDepartmens.filter((department) => department.department_id !== department_id);
                setAllDepartments(updatedAllCourses);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const totalPages = Math.ceil(filteredDepartments.length / departmentPerPage);

    const paginate = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };

    const goToPreviousPage = () => {
        setCurrentPage((prev) => (prev > 1 ? prev - 1 : 1));
    };

    const goToNextPage = () => {
        setCurrentPage((prev) => (prev < totalPages ? prev + 1 : totalPages));
    };
  return (
    <div>
        <div>
            <div className="p-6 max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">Manage departments</h1>

                {/* Search Input */}
                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Search by department name..."
                        className="w-full sm:w-1/2 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
                    <table className="min-w-full text-left text-gray-700">
                        <thead className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Name</th>
                                {/* <th className="px-6 py-4 font-semibold">Code</th> */}
                                {/* <th className="px-6 py-4 font-semibold">Credits</th> */}
                                <th className="px-6 py-4 font-semibold">Description</th>
                                {/* <th className="px-6 py-4 font-semibold">Year</th>
                                <th className="px-6 py-4 font-semibold">Semester</th> */}
                                <th className="px-6 py-4 font-semibold text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {displayedDepartments.length > 0 ? (
                                displayedDepartments.map((department) => (
                                    <tr key={department.department_id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-800">{department.department_name}</td>
                                        {/* <td className="px-6 py-4 text-gray-600">{course.code}</td> */}
                                        <td className="px-6 py-4 text-center text-gray-600">{department.department_description}</td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex gap-3 items-center justify-center">
                                                <button
                                                    className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
                                                    aria-label="Delete course"
                                                    onClick={() => handleDelete(department.department_id)}
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="px-6 py-10 text-center text-gray-500">
                                        No courses found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Controls */}
                {filteredDepartments.length > departmentPerPage && (
                    <div className="mt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                        <div className="text-sm text-gray-600">
                            Showing <span className="font-semibold">{(currentPage - 1) * departmentPerPage + 1}</span>
                             to <span className="font-semibold">{Math.min(currentPage * departmentPerPage, filteredDepartments.length)}</span>
                             of <span className="font-semibold">{filteredDepartments.length}</span> results
                        </div>
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={goToPreviousPage}
                                disabled={currentPage === 1}
                                className="p-2 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                aria-label="Previous page"
                            >
                                <ChevronLeft size={20} />
                            </button>

                            <span className="px-4 py-2 border border-gray-300 rounded-md bg-white text-sm text-gray-700">
                                Page {currentPage} of {totalPages}
                            </span>

                            <button
                                onClick={goToNextPage}
                                disabled={currentPage === totalPages}
                                className="p-2 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                aria-label="Next page"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>

    </div>
  )
}

export default AdminManageDepartments