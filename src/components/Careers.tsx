import React from 'react';
import { Mail, Briefcase } from 'lucide-react';

const Careers: React.FC = () => {
  return (
    <section className="py-16 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-4 rounded-full">
              <Briefcase className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-navy-900 mb-4">
            Join Our Team
          </h3>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            We're always looking for talented individuals who share our passion for innovation and entrepreneurship.
          </p>
          <div className="flex items-center justify-center space-x-2 text-blue-600">
            <Mail className="w-5 h-5" />
            <span className="text-lg font-medium">
              For career opportunities, contact us at:{' '}
              <a 
                href="mailto:careers@clarvoz.com" 
                className="hover:text-blue-800 transition-colors duration-300 underline"
              >
                careers@clarvoz.com
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;