import React from 'react';
import { Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & Mission */}
        <div>
          <h2 className="text-2xl font-bold mb-2">AISGP</h2>
          <p className="text-sm text-purple-100">
            AI-powered student guidance system to help you make smarter academic decisions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-purple-100">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/dashboard" className="hover:text-white">Dashboard</a></li>
            <li><a href="/courses" className="hover:text-white">Courses</a></li>
            <li><a href="/about" className="hover:text-white">About Us</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Resources</h3>
          <ul className="space-y-2 text-sm text-purple-100">
            <li><a href="/study-materials" className="hover:text-white">Study Materials</a></li>
            <li><a href="/recommendations" className="hover:text-white">Course Recommendations</a></li>
            <li><a href="/faq" className="hover:text-white">FAQs</a></li>
            <li><a href="/support" className="hover:text-white">Support</a></li>
          </ul>
        </div>

        {/* Social & Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Connect With Us</h3>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="hover:text-white"><Facebook size={20} /></a>
            <a href="#" className="hover:text-white"><Twitter size={20} /></a>
            <a href="#" className="hover:text-white"><Instagram size={20} /></a>
          </div>
          <p className="text-sm text-purple-100">Arba Minch, Ethiopia</p>
          <p className="text-sm text-purple-100">aisgp@university.edu</p>
        </div>
      </div>

      <div className="border-t border-purple-500 mt-10 pt-4 text-center text-sm text-purple-100">
        &copy; {new Date().getFullYear()} AISGP. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
