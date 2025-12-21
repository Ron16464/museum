export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="mb-3">Privacy Policy</h1>
          <p className="text-neutral-600">Last updated: December 14, 2024</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white p-8 md:p-12">
          <div className="prose prose-neutral max-w-none">
            <h2>Introduction</h2>
            <p>
              Visual Arts Minnesota ("we," "our," or "us") is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, and safeguard information when you 
              visit our website visualartsminnesota.com (the "Site").
            </p>

            <h2>Information We Collect</h2>
            
            <h3>Information You Provide</h3>
            <p>
              We may collect information that you voluntarily provide to us, including:
            </p>
            <ul>
              <li>Name and email address when you contact us</li>
              <li>Any other information you choose to provide in communications with us</li>
            </ul>

            <h3>Automatically Collected Information</h3>
            <p>
              When you visit our Site, we may automatically collect certain information about your 
              device and browsing actions, including:
            </p>
            <ul>
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>IP address</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website addresses</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Respond to your inquiries and communications</li>
              <li>Improve our website and user experience</li>
              <li>Analyze site usage and trends</li>
              <li>Maintain the security and integrity of our Site</li>
            </ul>

            <h2>Cookies and Tracking Technologies</h2>
            <p>
              We may use cookies and similar tracking technologies to enhance your experience on 
              our Site. Cookies are small data files stored on your device. You can control cookie 
              preferences through your browser settings.
            </p>

            <h2>Third-Party Services</h2>
            <p>
              Our Site may contain links to third-party websites or use third-party services. We 
              are not responsible for the privacy practices of these third parties. We encourage 
              you to review their privacy policies.
            </p>

            <h2>Data Security</h2>
            <p>
              We implement reasonable security measures to protect your information. However, no 
              method of transmission over the internet is 100% secure, and we cannot guarantee 
              absolute security.
            </p>

            <h2>Children's Privacy</h2>
            <p>
              Our Site is not intended for children under 13 years of age. We do not knowingly 
              collect personal information from children under 13.
            </p>

            <h2>Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt-out of certain uses of your information</li>
            </ul>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any 
              changes by posting the new Privacy Policy on this page and updating the "Last 
              updated" date.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or our privacy practices, please 
              contact us at:
            </p>
            <p>
              Email: <a href="mailto:info@visualartsminnesota.com">info@visualartsminnesota.com</a>
              <br />
              Location: Minneapolis, Minnesota
            </p>

            <div className="mt-8 pt-8 border-t border-neutral-200">
              <p className="text-sm text-neutral-600 mb-0">
                By using our Site, you consent to this Privacy Policy and our collection and use 
                of information as described herein.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
