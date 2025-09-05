import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, Lightbulb, Award } from 'lucide-react';

const Projects: React.FC = () => {
  const [projectCount, setProjectCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('projects');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setProjectCount((prev) => {
          if (prev < 100) {
            return prev + 2;
          }
          clearInterval(interval);
          return 100;
        });
      }, 30);

      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const stats = [
    {
      icon: Lightbulb,
      value: '100+',
      label: 'Ideas Transformed',
      color: 'text-yellow-500'
    },
    {
      icon: TrendingUp,
      value: '85%',
      label: 'Success Rate',
      color: 'text-green-500'
    },
    {
      icon: Users,
      value: '500+',
      label: 'Entrepreneurs Supported',
      color: 'text-blue-500'
    },
    {
      icon: Award,
      value: '$50M+',
      label: 'Total Funding Raised',
      color: 'text-purple-500'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-navy-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-blue-400 rounded-full" />
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-blue-300 rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-blue-500 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Our Impact
          </h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto mb-8" />
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            Over <span className="text-blue-400 font-bold">{projectCount}+</span> Projects Successfully Supported
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center group hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <div className="mb-6">
                  <IconComponent className={`w-12 h-12 mx-auto ${stat.color} group-hover:scale-110 transition-transform duration-300`} />
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-300 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-navy-700 rounded-2xl p-8 sm:p-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              We're always looking for the next breakthrough idea. Let's discuss how we can help turn your vision into reality.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-navy-900 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;