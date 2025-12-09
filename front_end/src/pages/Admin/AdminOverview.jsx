// src/pages/Admin/AdminOverviewPage.js
import React from 'react';

const AdminOverviewPage = () => {
  const stats = [
    { title: "Registered Users", value: 28, icon: "👥" },
    // { title: "Submitted Grades", value: 450, icon: "📊" },
    { title: "Courses Tracked", value: 75, icon: "📚" },
    { title: "Recommendations Made", value: 200, icon: "💡" }
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-800">🛠️ Admin Dashboard Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 transform hover:scale-105 transition-transform duration-300"
          >
            <div className="flex items-center justify-between mb-3">
                <p className="text-lg font-semibold text-gray-700">{stat.title}</p>
                <span className="text-2xl">{stat.icon}</span>
            </div>
            <p className="text-4xl font-bold text-indigo-600">{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 bg-white shadow-lg rounded-xl p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
        <p className="text-gray-600">
          Welcome to the admin dashboard. Use the navigation menu on the left to manage different aspects of the application.
          This overview page provides a quick glance at key metrics.
        </p>
        {/* You can add more summary information or quick links here */}
      </div>
    </div>
  );
};

export default AdminOverviewPage;