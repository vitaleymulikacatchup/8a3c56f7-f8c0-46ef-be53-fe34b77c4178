import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

const CaseStudies = () => {
  const caseStudy = {
    title: 'Dios',
    description: 'A comprehensive digital platform that revolutionized how businesses manage their operations with AI-powered insights and automation.',
    metrics: [
      { label: 'Revenue Increase', value: '$2,500' },
      { label: 'User Growth', value: '150%' },
      { label: 'Performance Boost', value: '3x' }
    ],
    image: '/images/dios-dashboard.png'
  };

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-dark-900 mb-4">
            Case Studies
          </h2>
        </div>

        <div className="case-study-card">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div>
                <h3 className="text-4xl font-bold mb-4">
                  {caseStudy.title}
                </h3>
                <p className="text-blue-100 text-lg leading-relaxed">
                  {caseStudy.description}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {caseStudy.metrics.map((metric, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold mb-1">
                      {metric.value}
                    </div>
                    <div className="text-blue-200 text-sm">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <button className="flex items-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                <span>View Case Study</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Content - Dashboard Preview */}
            <div className="relative">
              <div className="bg-white rounded-xl p-6 shadow-2xl">
                <img 
                  src={caseStudy.image}
                  alt="Dios Dashboard"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;