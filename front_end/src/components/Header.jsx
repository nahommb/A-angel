import { GraduationCap } from "lucide-react";
import { useNavigate } from "react-router";
import { useAuth } from "./context/Authcontext";

const Header = () => {
 const navigate = useNavigate();
	const user = useAuth();
	const { islogged, setIslogged, currentuser, setCurrentUser, logout } =
		useAuth();
	const handleLogout = () => {
		logout();
		navigate("/login");
	};
  return (
    <header className="bg-gradient-to-r from-indigo-700 to-purple-700 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo & Brand */}
        <div className="flex items-center space-x-3">
          <GraduationCap size={28} className="text-white" />
          <h1 className="text-2xl font-bold text-white tracking-wide">
            AISGP
          </h1>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-6">
          <a href="/" className="text-white hover:text-purple-100 transition">
            Home
          </a>
          <a href="/dashboard" className="text-white hover:text-purple-100 transition">
            Dashboard
          </a>
          <a href="/academicinfo" className="text-white hover:text-purple-100 transition">
            department-info
          </a>
          <a href="/admin" className="text-white hover:text-purple-100 transition">
            admin
          </a>
          {/* <a href="/courses" className="text-white hover:text-purple-100 transition">
            Courses
          </a>
          <a href="/about" className="text-white hover:text-purple-100 transition">
            About
          </a> */}
        </nav>

        {/* Call to Action */}
        <div>
          {islogged?( <a
            href="/signup"
            className="bg-white text-purple-700 px-4 py-2 rounded-lg font-medium hover:bg-purple-100 transition"
            onClick={handleLogout}
          >
           logout
          </a>): <a
            href="/login"
            className="bg-white text-purple-700 px-4 py-2 rounded-lg font-medium hover:bg-purple-100 transition"
          >
           login
          </a>}
         
        </div>
      </div>
    </header>
  );
};

export default Header;

