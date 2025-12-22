export const dynamic = 'force-dynamic';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="mb-3 text-4xl font-serif text-neutral-900">Privacy Policy</h1>
          <p className="text-neutral-600 max-w-2xl text-lg">
            Your privacy is important to us.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-neutral max-w-none">
          <p className="text-lg text-neutral-700">
            At Visual Arts Minnesota, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.
          </p>

          <h3>Information Collection</h3>
          <p>
            We may collect personal information such as name, email address, and demographic information when you subscribe to our newsletter or contact us via our website forms.
          </p>

          <h3>Data Usage</h3>
          <p>
            We use the collected information to improve our services, send newsletters, and respond to inquiries. We do not sell or share your personal information with third parties.
          </p>

          <h3>Cookies</h3>
          <p>
            We use cookies to enhance your experience on our site. You can choose to disable cookies through your browser settings.
          </p>

          <h3>Contact Us</h3>
          <p>
            If you have any questions about this Privacy Policy, please contact us.
          </p>
        </div>
      </div>
    </div>
  );
}
