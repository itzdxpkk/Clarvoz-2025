import React, { useState, useEffect } from 'react';
import { X, FileText, CheckCircle } from 'lucide-react';

interface TermsModalProps {
  onAccept: () => void;
  onDecline: () => void;
}

const TermsModal: React.FC<TermsModalProps> = ({ onAccept, onDecline }) => {
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;
    setHasScrolledToBottom(isAtBottom);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <FileText className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-navy-900">Terms and Conditions</h2>
          </div>
          <button
            onClick={onDecline}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-300"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div 
          className="flex-1 overflow-y-auto p-6 text-gray-700 leading-relaxed"
          onScroll={handleScroll}
        >
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Effective Date: January 1, 2025</h3>
              <p>
                Welcome to CLARVOZ ("Company," "we," "our," or "us"). These Terms and Conditions ("Terms") govern your use of our website, services, and any related applications or platforms (collectively, the "Services") operated by CLARVOZ.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">1. Acceptance of Terms</h3>
              <p>
                By accessing or using our Services, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, please do not use our Services.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">2. Eligibility</h3>
              <p>
                You must be at least 18 years old or have reached the age of majority in your jurisdiction to use our Services. By using our Services, you represent and warrant that you meet these eligibility requirements.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">3. Description of Services</h3>
              <p>
                CLARVOZ is a startup investment and incubation company that provides funding, technical support, marketing assistance, and business development services to entrepreneurs and innovators. Our Services include but are not limited to:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                <li>Investment opportunities and funding</li>
                <li>Technical team allocation and development support</li>
                <li>Marketing and business strategy consultation</li>
                <li>Mentorship and guidance programs</li>
                <li>Network access and partnership opportunities</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">4. Idea Submission and Intellectual Property</h3>
              <p>
                When you submit ideas, proposals, or any intellectual property through our Services:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                <li>You retain ownership of your original ideas and intellectual property</li>
                <li>You grant us a non-exclusive license to review, evaluate, and potentially invest in your ideas</li>
                <li>You represent that you have the right to submit the ideas and that they do not infringe on third-party rights</li>
                <li>We may provide feedback, suggestions, or modifications, which become part of our collaborative process</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">5. Confidentiality</h3>
              <p>
                We understand the sensitive nature of startup ideas and business plans. We commit to maintaining confidentiality of all submitted materials and will not disclose your information to unauthorized third parties without your explicit consent, except as required by law.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">6. User Responsibilities</h3>
              <p>You agree to:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                <li>Provide accurate and complete information</li>
                <li>Use our Services only for lawful purposes</li>
                <li>Not submit false, misleading, or fraudulent information</li>
                <li>Respect intellectual property rights of others</li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">7. Investment and Funding</h3>
              <p>
                Investment decisions are made at our sole discretion based on various factors including but not limited to market potential, team capabilities, and strategic fit. Not all submitted ideas will receive funding or support. Investment terms, if offered, will be subject to separate agreements.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">8. Limitation of Liability</h3>
              <p>
                To the fullest extent permitted by law, CLARVOZ shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities, arising from your use of our Services.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">9. Indemnification</h3>
              <p>
                You agree to indemnify and hold harmless CLARVOZ, its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of our Services or violation of these Terms.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">10. Website Content and Availability</h3>
              <p>
                We strive to maintain accurate and up-to-date information on our website, but we make no warranties regarding the completeness, accuracy, or availability of our Services. We reserve the right to modify or discontinue any aspect of our Services at any time.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">11. Privacy Policy</h3>
              <p>
                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information when you use our Services. By using our Services, you consent to our Privacy Policy.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">12. Modifications to Terms</h3>
              <p>
                We reserve the right to modify these Terms at any time. We will notify users of significant changes through our website or email. Continued use of our Services after modifications constitutes acceptance of the updated Terms.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">13. Termination</h3>
              <p>
                We may terminate or suspend your access to our Services at any time, with or without cause, and with or without notice. You may also terminate your use of our Services at any time.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">14. Governing Law</h3>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of [Your Jurisdiction], without regard to its conflict of law provisions.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">15. Contact Information</h3>
              <p>
                If you have any questions about these Terms, please contact us at:
              </p>
              <div className="mt-2 space-y-1">
                <p>Email: legal@clarvoz.com</p>
                <p>Phone: +1 (555) 123-4567</p>
                <p>Address: [Your Business Address]</p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-8">
              <p className="text-blue-800 font-medium">
                By clicking "Accept" below, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center space-x-2">
            {hasScrolledToBottom ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
            )}
            <span className={`text-sm ${hasScrolledToBottom ? 'text-green-600' : 'text-gray-500'}`}>
              {hasScrolledToBottom ? 'Terms reviewed' : 'Please scroll to read all terms'}
            </span>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={onDecline}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-300"
            >
              Decline
            </button>
            <button
              onClick={onAccept}
              disabled={!hasScrolledToBottom}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                hasScrolledToBottom
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Accept & Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;