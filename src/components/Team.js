import React from 'react';
import { Linkedin } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Alex Thompson',
      role: 'Lead Developer',
      bio: 'Full-stack developer with 8+ years of experience in React and Node.js',
      avatar: '/images/team-1.jpg',
      linkedin: '#'
    },
    {
      name: 'Maria Garcia',
      role: 'UI/UX Designer',
      bio: 'Creative designer focused on user-centered design and modern interfaces',
      avatar: '/images/team-2.jpg',
      linkedin: '#'
    },
    {
      name: 'David Kim',
      role: 'Backend Engineer',
      bio: 'Specialized in scalable backend systems and database optimization',
      avatar: '/images/team-3.jpg',
      linkedin: '#'
    }
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-dark-900 mb-4">
            Sargas Team
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-600 font-medium text-xl">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-dark-900 mb-1">
                {member.name}
              </h3>
              
              <p className="text-primary-600 font-medium mb-3">
                {member.role}
              </p>
              
              <p className="text-gray-600 text-sm mb-4">
                {member.bio}
              </p>
              
              <a 
                href={member.linkedin}
                className="inline-flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;