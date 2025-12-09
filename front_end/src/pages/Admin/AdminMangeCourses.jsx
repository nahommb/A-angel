import basepath from '@/components/Url';
import { Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useEffect, useState } from 'react';

function AdminMangeCourses() {
    const [allCourses, setAllCourses] = useState([]);
    const [filteredCourses, setFilteredCourses] = useState([]);
    const [displayedCourses, setDisplayedCourses] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [coursesPerPage] = useState(6);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await basepath.get("/course");
                setAllCourses(response.data);
                setFilteredCourses(response.data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchCourses();
    }, []);

    useEffect(() => {
        const filtered = allCourses.filter((course) =>
            course.course_name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredCourses(filtered);
        setCurrentPage(1); // Reset to first page on search
    }, [searchQuery, allCourses]);

    useEffect(() => {
        const indexOfLastCourse = currentPage * coursesPerPage;
        const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
        setDisplayedCourses(filteredCourses.slice(indexOfFirstCourse, indexOfLastCourse));
    }, [filteredCourses, currentPage, coursesPerPage]);

    const handleDelete = async (course_id) => {
        try {
            const response = await basepath.delete(`/course/${course_id}`);
            if (response.status === 200) {
                const updatedAllCourses = allCourses.filter((course) => course.course_id !== course_id);
                setAllCourses(updatedAllCourses);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);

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
            <div className="p-6 max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">📚 Manage Courses</h1>

                {/* Search Input */}
                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Search by course name..."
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
                                <th className="px-6 py-4 font-semibold">Code</th>
                                <th className="px-6 py-4 font-semibold">Credits</th>
                                <th className="px-6 py-4 font-semibold">Department</th>
                                <th className="px-6 py-4 font-semibold">Year</th>
                                <th className="px-6 py-4 font-semibold">Semester</th>
                                <th className="px-6 py-4 font-semibold text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {displayedCourses.length > 0 ? (
                                displayedCourses.map((course) => (
                                    <tr key={course.course_id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-800">{course.course_name}</td>
                                        <td className="px-6 py-4 text-gray-600">{course.code}</td>
                                        <td className="px-6 py-4 text-center text-gray-600">{course.credits}</td>
                                        <td className="px-6 py-4 text-center text-gray-600">{course.department_name}</td>
                                        <td className="px-6 py-4 text-center text-gray-600">{course.year_offered}</td>
                                        <td className="px-6 py-4 text-center text-gray-600">{course.semester_offered}</td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex gap-3 items-center justify-center">
                                                <button
                                                    className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
                                                    aria-label="Delete course"
                                                    onClick={() => handleDelete(course.course_id)}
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
                {filteredCourses.length > coursesPerPage && (
                    <div className="mt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                        <div className="text-sm text-gray-600">
                            Showing <span className="font-semibold">{(currentPage - 1) * coursesPerPage + 1}</span>
                             to <span className="font-semibold">{Math.min(currentPage * coursesPerPage, filteredCourses.length)}</span>
                             of <span className="font-semibold">{filteredCourses.length}</span> results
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
    );
}

export default AdminMangeCourses;
