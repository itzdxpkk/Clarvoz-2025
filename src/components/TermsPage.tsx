import React from 'react';
import { ArrowLeft, FileText, Download } from 'lucide-react';

interface TermsPageProps {
  onClose: () => void;
}

const TermsPage: React.FC<TermsPageProps> = ({ onClose }) => {
  const handleDownloadPDF = () => {
    // In a real implementation, this would download the actual PDF
    alert('Terms & Conditions PDF download would start here');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={onClose}
              className="flex items-center space-x-2 text-gray-600 hover:text-navy-900 transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Website</span>
            </button>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={handleDownloadPDF}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-300"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12">
          <div className="flex items-center space-x-3 mb-8">
            <FileText className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl sm:text-4xl font-bold text-navy-900">Terms and Conditions</h1>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">Effective Date: January 1, 2025</h3>
              <p>
                Welcome to CLARVOZ ("Company," "we," "our," or "us"). These Terms and Conditions ("Terms") govern your use of our website, services, and any related applications or platforms (collectively, the "Services") operated by CLARVOZ.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">1. Acceptance of Terms</h3>
              <p>
                By accessing or using our Services, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, please do not use our Services.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">2. Eligibility</h3>
              <p>
                You must be at least 18 years old or have reached the age of majority in your jurisdiction to use our Services. By using our Services, you represent and warrant that you meet these eligibility requirements.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">3. Description of Services</h3>
              <p>
                CLARVOZ is a startup investment and incubation company that provides funding, technical support, marketing assistance, and business development services to entrepreneurs and innovators. Our Services include but are not limited to:
              </p>
              <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
                <li>Investment opportunities and funding</li>
                <li>Technical team allocation and development support</li>
                <li>Marketing and business strategy consultation</li>
                <li>Mentorship and guidance programs</li>
                <li>Network access and partnership opportunities</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">4. Idea Submission and Intellectual Property</h3>
              <p>
                When you submit ideas, proposals, or any intellectual property through our Services:
              </p>
              <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
                <li>You retain ownership of your original ideas and intellectual property</li>
                <li>You grant us a non-exclusive license to review, evaluate, and potentially invest in your ideas</li>
                <li>You represent that you have the right to submit the ideas and that they do not infringe on third-party rights</li>
                <li>We may provide feedback, suggestions, or modifications, which become part of our collaborative process</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">5. Confidentiality</h3>
              <p>
                We understand the sensitive nature of startup ideas and business plans. We commit to maintaining confidentiality of all submitted materials and will not disclose your information to unauthorized third parties without your explicit consent, except as required by law.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">6. User Responsibilities</h3>
              <p>You agree to:</p>
              <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
                <li>Provide accurate and complete information</li>
                <li>Use our Services only for lawful purposes</li>
                <li>Not submit false, misleading, or fraudulent information</li>
                <li>Respect intellectual property rights of others</li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">7. Investment and Funding</h3>
              <p>
                Investment decisions are made at our sole discretion based on various factors including but not limited to market potential, team capabilities, and strategic fit. Not all submitted ideas will receive funding or support. Investment terms, if offered, will be subject to separate agreements.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">8. Limitation of Liability</h3>
              <p>
                To the fullest extent permitted by law, CLARVOZ shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities, arising from your use of our Services.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">9. Indemnification</h3>
              <p>
                You agree to indemnify and hold harmless CLARVOZ, its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of our Services or violation of these Terms.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">10. Website Content and Availability</h3>
              <p>
                We strive to maintain accurate and up-to-date information on our website, but we make no warranties regarding the completeness, accuracy, or availability of our Services. We reserve the right to modify or discontinue any aspect of our Services at any time.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">11. Privacy Policy</h3>
              <p>
                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information when you use our Services. By using our Services, you consent to our Privacy Policy.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">12. Modifications to Terms</h3>
              <p>
                We reserve the right to modify these Terms at any time. We will notify users of significant changes through our website or email. Continued use of our Services after modifications constitutes acceptance of the updated Terms.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">13. Termination</h3>
              <p>
                We may terminate or suspend your access to our Services at any time, with or without cause, and with or without notice. You may also terminate your use of our Services at any time.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">14. Governing Law</h3>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of [Your Jurisdiction], without regard to its conflict of law provisions.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">15. Contact Information</h3>
              <p>
                If you have any questions about these Terms, please contact us at:
              </p>
              <div className="mt-3 bg-gray-50 border border-gray-200 rounded-lg p-4">
                <p><strong>Email:</strong> legal@clarvoz.com</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Address:</strong> [Your Business Address]</p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-12">
              <p className="text-blue-800 font-medium text-center">
                Last Updated: January 1, 2025
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;