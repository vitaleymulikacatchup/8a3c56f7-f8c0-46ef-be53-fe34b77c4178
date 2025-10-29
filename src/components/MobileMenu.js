import React from 'react';
import { X, Mail, Linkedin } from 'lucide-react';

const MobileMenu = ({ onClose }) => {
  return (
    <div className="mobile-menu">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="text-xl font-bold text-dark-900">Sargas</span>
        </div>
        <button onClick={onClose}>
          <X className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Menu */}
        <div>
          <h3 className="font-semibold text-dark-900 mb-4">Menu</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">Case Studies</a></li>
            <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">Blog</a></li>
            <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">Contacts</a></li>
            <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">About Us</a></li>
            <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">FAQ</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-dark-900 mb-4">Services</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">Web Development</a></li>
            <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">Mobile Development</a></li>
            <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">Support and Maintenance</a></li>
          </ul>
        </div>
      </div>

      {/* Contact Info */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-gray-600 mb-2">
          Feel free to drop us a note:
        </p>
        <div className="flex items-center space-x-2">
          <Mail className="w-4 h-4 text-primary-600" />
          <a href="mailto:contact@sargas.io" className="text-primary-600 font-medium">
            contact@sargas.io
          </a>
        </div>
      </div>

      {/* Social */}
      <div className="mt-6">
        <a href="#" className="inline-flex items-center justify-center w-10 h-10 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
          <Linkedin className="w-5 h-5" />
        </a>
      </div>

      {/* Footer Links */}
      <div className="mt-8 pt-6 border-t border-gray-200 flex space-x-6">
        <a href="#" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
          Privacy Policy
        </a>
        <a href="#" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
          Terms of Use
        </a>
      </div>
    </div>
  );
};

export default MobileMenu;