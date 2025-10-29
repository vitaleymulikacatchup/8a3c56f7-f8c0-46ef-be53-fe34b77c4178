import React from 'react';
import { Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-xl font-bold text-dark-900">Sargas</span>
            </div>
            <p className="text-gray-600 mb-4">
              AI-powered web development solutions delivered in 12 weeks. 
              We help businesses transform their ideas into powerful digital platforms.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Menu Links */}
          <div>
            <h3 className="font-semibold text-dark-900 mb-4">Menu</h3>
            <ul className="space-y-2">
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
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">Web Development</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">Mobile Development</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">Support and Maintenance</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">
            © 2024 Sargas. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;