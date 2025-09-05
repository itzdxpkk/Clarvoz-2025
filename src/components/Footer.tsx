import React from 'react';
import { Lightbulb, ExternalLink } from 'lucide-react';

interface FooterProps {
  onShowTerms: () => void;
}

const Footer: React.FC<FooterProps> = ({ onShowTerms }) => {
  const footerLinks = {
    Company: ['About Us', 'Leadership', 'Mission', 'Vision'],
    Resources: ['Investment Guide', 'Startup Resources', 'Success Stories', 'FAQ'],
    Support: ['Contact Us', 'Help Center', 'Documentation', 'Community'],
    Legal: ['Privacy Policy', 'Terms & Conditions', 'Cookie Policy', 'Disclaimer']
  };

  const handleLinkClick = (section: string, link: string) => {
    if (link === 'Terms & Conditions') {
      onShowTerms();
    } else if (link === 'About Us') {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    } else if (link === 'Contact Us') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <Lightbulb className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-bold">CLARVOZ</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Where Ideas Speak. Transforming innovative concepts into successful startups through strategic investment and comprehensive support.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300 cursor-pointer">
                <ExternalLink className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300 cursor-pointer">
                <ExternalLink className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300 cursor-pointer">
                <ExternalLink className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-lg font-semibold mb-4 text-blue-400">{section}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => handleLinkClick(section, link)}
                      className="text-gray-300 hover:text-white transition-colors duration-300 text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 CLARVOZ. All Rights Reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <button
                onClick={onShowTerms}
                className="text-gray-400 hover:text-white text-sm transition-colors duration-300"
              >
                Terms & Conditions
              </button>
              <button className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;