import React from 'react';
import { X } from 'lucide-react';

const CookieModal = ({ onAccept, onDeny }) => {
  return (
    <div className="cookie-modal">
      <button 
        onClick={onDeny}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
      >
        <X className="w-5 h-5" />
      </button>
      
      <h3 className="text-lg font-semibold text-dark-900 mb-4">
        This site uses cookies
      </h3>
      
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
        We and selected third parties use cookies (or similar technologies) for 
        technical purposes, to enhance and analyze site usage, to support our 
        marketing efforts, and for other purposes described below.
      </p>
      
      <p className="text-gray-600 text-sm mb-6 leading-relaxed">
        By clicking "Accept all", you agree to the storing of cookies on your 
        device for these purposes.
      </p>
      
      <div className="flex space-x-3">
        <button 
          onClick={onDeny}
          className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Deny
        </button>
        <button 
          onClick={onAccept}
          className="flex-1 px-4 py-2 bg-dark-800 text-white rounded-lg hover:bg-dark-700 transition-colors"
        >
          Accept all
        </button>
      </div>
    </div>
  );
};

export default CookieModal;