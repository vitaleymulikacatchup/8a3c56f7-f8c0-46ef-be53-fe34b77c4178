import React from 'react';

const Stats = () => {
  const stats = [
    {
      number: '92%',
      label: 'Client Satisfaction Rate',
      description: 'Based on project completion surveys'
    },
    {
      number: '50+',
      label: 'Successful Projects',
      description: 'Delivered across various industries'
    },
    {
      number: '30k+',
      label: 'Lines of Code',
      description: 'Written and optimized for performance'
    },
    {
      number: '100%',
      label: 'On-Time Delivery',
      description: 'Meeting deadlines consistently'
    }
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="stats-counter mb-2">
                {stat.number}
              </div>
              <h3 className="text-lg font-semibold text-dark-900 mb-1">
                {stat.label}
              </h3>
              <p className="text-sm text-gray-600">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;