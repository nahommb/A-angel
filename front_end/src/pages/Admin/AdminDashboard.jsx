import { Link } from "react-router";

const AdminDashboard = () => {
    const stats = [
      { title: "Registered Users", value: 128 },
      { title: "Submitted Grades", value: 450 },
      { title: "Courses Tracked", value: 35 },
      { title: "Recommendations Made", value: 200 }
    ];
  
    const adminLinks = [
      { label: "Manage Users", to: "/admin/user" },
      { label: "add courses", to: "/admin/addcourse" },
      { label: "add epartment", to: "/admin/adddepartment" },
      { label: "add prerequisite", to: "/admin/addprerequisite" },
      { label: "manage prerequisite", to: "/admin/manageprerequisite" },
      // { label: "manage study strategy", to: "/admin/managestrategy" }
      { label: "manage course", to: "/admin/managecourse" },
      { label: "manage department", to: "/admin/managedepartment" }
    ];
  
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">🛠️ Admin Dashboard</h1>
  
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white shadow rounded-lg p-6 border border-gray-200 text-center"
            >
              <p className="text-sm text-gray-500 mb-2">{stat.title}</p>
              <p className="text-2xl font-bold text-blue-600">{stat.value}</p>
            </div>
          ))}
        </div>
  
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {adminLinks.map((link, idx) => (
            <Link
              key={idx}
              to={link.to}
              className="block p-6 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 text-blue-800 font-medium"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    );
  };
  

  export default AdminDashboard;