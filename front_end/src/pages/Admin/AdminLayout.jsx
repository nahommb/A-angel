// src/components/AdminLayout.js (or a similar path)
import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminDashboardSidebar from './AdminDashboardSidebar'; // We'll create/modify this

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Left Sidebar */}
      <div className="w-64 bg-gray-800 text-white p-4 space-y-6 fixed top-0 left-0 h-full pt-16 md:pt-20"> {/* Adjust pt if header height changes */}
        <AdminDashboardSidebar />
      </div>

      {/* Right Content Area */}
      <div className="flex-1 ml-64 p-6 pt-20 md:pt-24"> {/* ml-64 should match sidebar width, adjust pt for header */}
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;