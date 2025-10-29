import React from 'react';
import { Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-dark-900 mb-4">
            How can we help? Let's talk
          </h2>
          
          <div className="flex items-center justify-center space-x-2 mb-8">
            <Mail className="w-5 h-5 text-primary-600" />
            <span className="text-gray-700">
              Feel free to drop us a note: 
              <a href="mailto:contact@sargas.io" className="text-primary-600 hover:text-primary-700 font-medium">
                contact@sargas.io
              </a>
            </span>
          </div>
          
          <button className="btn-primary">
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;