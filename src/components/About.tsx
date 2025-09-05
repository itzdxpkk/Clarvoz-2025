import React from 'react';
import { Users, Target, Rocket } from 'lucide-react';

const About: React.FC = () => {
  const leaders = [
    { name: 'Eshwar', role: 'CEO', icon: Target },
    { name: 'Ruchitha', role: 'CMO', icon: Users },
    { name: 'Deepak', role: 'CTO', icon: Rocket },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-navy-900 mb-6">
            About Us
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8" />
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Clarvoz is a professional startup investment and incubation company where ideas are 
            transformed into reality with funding, technical teams, and marketing support. We believe 
            every great idea deserves the opportunity to change the world.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center group">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300">
              <Target className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">Strategic Investment</h3>
            <p className="text-gray-600">
              We provide the capital and strategic guidance needed to turn your vision into a thriving business.
            </p>
          </div>

          <div className="text-center group">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300">
              <Users className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">Expert Teams</h3>
            <p className="text-gray-600">
              Access to world-class technical and marketing teams to bring your ideas to life.
            </p>
          </div>

          <div className="text-center group">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300">
              <Rocket className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">End-to-End Support</h3>
            <p className="text-gray-600">
              From concept to market launch, we support you through every stage of your startup journey.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12">
          <h3 className="text-3xl font-bold text-navy-900 text-center mb-12">Leadership Team</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {leaders.map((leader, index) => {
              const IconComponent = leader.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="relative mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-navy-600 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute inset-0 w-24 h-24 bg-blue-400/20 rounded-full mx-auto animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h4 className="text-2xl font-bold text-navy-900 mb-2">{leader.name}</h4>
                  <p className="text-blue-600 font-semibold text-lg">{leader.role}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;