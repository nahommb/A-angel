// src/pages/Admin/AdminDashboardSidebar.js
// (Previously AdminDashboard.js, now focused on navigation)
import React from 'react';
import { NavLink } from 'react-router-dom'; // Use NavLink for active styling

const AdminDashboardSidebar = () => {
  const adminLinks = [
    { label: "Dashboard Overview", to: "/admin" }, // Link to the main admin page (stats, etc.)
    { label: "Manage Users", to: "/admin/user" },
    { label: "Add Courses", to: "/admin/addcourse" },
    { label: "Manage Courses", to: "/admin/managecourse" },
    { label: "Add Department", to: "/admin/adddepartment" },
    { label: "Manage Departments", to: "/admin/managedepartment" },
    { label: "Add Prerequisite", to: "/admin/addprerequisite" },
    { label: "Manage Prerequisites", to: "/admin/manageprerequisite" },
    // { label: "Manage Study Strategy", to: "/admin/managestrategy" } // Uncomment if you have this page
  ];

  // Style for active NavLink
  const activeStyle = "bg-blue-700 text-white";
  const inactiveStyle = "text-gray-300 hover:bg-gray-700 hover:text-white";

  return (
    <nav className="flex flex-col space-y-2">
      <h2 className="text-xl font-semibold mb-4 px-2">Admin Menu</h2>
      {adminLinks.map((link) => (
        <NavLink
          key={link.label}
          to={link.to}
          // `end` prop is important for the base "/admin" route to not stay active for all sub-routes
          end={link.to === "/admin"} 
          className={({ isActive }) =>
            `flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-150
             ${isActive ? activeStyle : inactiveStyle}`
          }
        >
          {/* You can add icons here if you want */}
          <span>{link.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default AdminDashboardSidebar;