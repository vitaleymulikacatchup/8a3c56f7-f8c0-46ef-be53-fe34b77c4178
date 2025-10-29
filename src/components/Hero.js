import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const techStack = [
    { name: 'React', color: 'bg-blue-100 text-blue-800' },
    { name: 'Node.js', color: 'bg-green-100 text-green-800' },
    { name: 'Python', color: 'bg-yellow-100 text-yellow-800' },
    { name: 'PostgreSQL', color: 'bg-blue-100 text-blue-800' },
    { name: 'MongoDB', color: 'bg-green-100 text-green-800' },
    { name: 'Nginx', color: 'bg-green-100 text-green-800' },
    { name: 'Redis', color: 'bg-red-100 text-red-800' },
    { name: 'TypeScript', color: 'bg-blue-100 text-blue-800' },
    { name: 'JavaScript', color: 'bg-yellow-100 text-yellow-800' }
  ];

  return (
    <section className="bg-gray-50 pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-primary-600">AI-powered</span>
                <br />
                <span className="text-dark-900">web development</span>
                <br />
                <span className="text-primary-600">in 12 weeks</span>
              </h1>
              
              <div className="flex items-center space-x-3">
                <span className="text-gray-700 font-medium">Powered by</span>
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-red-300 rounded-full"></div>
                  </div>
                  <span className="font-semibold text-dark-900">n8n</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary flex items-center space-x-2">
                <span>Start Discovery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="btn-secondary flex items-center space-x-2">
                <div className="w-5 h-5 bg-white rounded flex items-center justify-center">
                  <div className="w-3 h-3 bg-dark-800 rounded"></div>
                </div>
                <span>Portfolio Showcase</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">t</span>
                </div>
                <span className="text-sm text-gray-600">Telegram</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">W</span>
                </div>
                <span className="text-sm text-gray-600">WhatsApp</span>
              </div>
            </div>
          </div>

          {/* Right Content - 3D Visual */}
          <div className="relative">
            <div className="w-full h-96 flex items-center justify-center">
              <div className="relative">
                {/* 3D Sphere/Rings */}
                <div className="w-80 h-80 relative animate-float">
                  <img 
                    src="/images/3d-rings.png" 
                    alt="3D Abstract Rings" 
                    className="w-full h-full object-contain opacity-80"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <div className="flex flex-wrap gap-3 justify-center">
            {techStack.map((tech, index) => (
              <span 
                key={index}
                className={`tech-tag ${tech.color}`}
              >
                #{tech.name.toLowerCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;