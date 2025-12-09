import { useAuth } from "@/components/context/Authcontext";
import React from "react";
import { Link } from "react-router-dom";

const UserDashboard = () => {
  const user=useAuth()
  const userId=user?.currentuser?.userId;
  const name =user?.currentuser?.firstName;
  // const dummyGpaData = [
  //   { semester: "Year 1 Sem 1", gpa: 3.2 },
  //   { semester: "Year 1 Sem 2", gpa: 3.5 },
  //   { semester: "Year 2 Sem 1", gpa: 3.1 },
  //   { semester: "Year 2 Sem 2", gpa: 3.7 },
  //   { semester: "Year 3 Sem 1", gpa: 2.9 }
  // ];
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Welcome {name} to your Dashboard</h1>

        {/* Quick Stats Section */}
       

        {/* Actions / Navigation Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <DashboardCard
            title="Input Grades"
            description="Enter your semester results to track your academic progress."
            to="/inputgrade"
          />
          <DashboardCard
            title="department recommendation"
            description="View AI-powered course recommendations for your next semester."
            to="/departmentrecommendation"
          />
          <DashboardCard
            title="get course recommendation"
            description="Get insights into which department best suits your strengths."
            to="/courserecommendation"
          />
          <DashboardCard
            title="all departments"
            description="Explore possible career paths and skills based on your academic data."
            to="/academicinfo"
          />
         
          <DashboardCard
            title="all courses"
            description="Update your personal info and account settings."
            to="/semestercourses"
          />
        
          <DashboardCard
            title="see performance"
            description="Update your personal info and account settings."
            to="/checkperformance"
          />
           <DashboardCard
            title="profile"
            description="Update your personal info and account settings."
            to="/profile"
          />
        </div>
      </div>
      {/* GPA Performance Chart */}
       </div>
  );
};

const DashboardCard = ({ title, description, to }) => (
  <Link
    to={to}
    className="bg-white hover:bg-blue-50 p-6 rounded-lg shadow transition duration-300 border border-transparent hover:border-blue-300"
  >
    <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </Link>
);

export default UserDashboard;
