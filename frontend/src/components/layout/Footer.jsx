// src/components/layout/Footer.jsx
import React from 'react';
import logo from '../../assets/logo.jpg';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8">
          {/* Logo */}
          <div className="space-y-4 md:col-span-2">
            <img src={logo} alt="CampusConnect Logo" className="h-10 w-auto object-contain mb-3" />
            <p className="text-sm text-gray-400 max-w-md">
              Connecting campus life, academics, and community in one unified platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold text-white tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white">Dashboard</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white">Community</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white">Academics</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white">Events</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-base font-semibold text-white tracking-wider mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white">Support</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white">Terms</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} CampusConnect. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
