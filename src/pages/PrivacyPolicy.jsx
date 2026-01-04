import { useState, useEffect } from 'react';
import Loading from '../components/Loading';

const PrivacyPolicy = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-white" style={{ marginTop: '82px' }}>
      {/* Hero */}
      <div className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
          <p className="text-gray-400 mt-2">Last updated: January 1, 2024</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
            <p className="text-gray-600 mb-4">
              Welcome to TRYONA. We respect your privacy and are committed to protecting your personal data. 
              This privacy policy will inform you about how we look after your personal data when you visit 
              our website and tell you about your privacy rights.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
            <p className="text-gray-600 mb-4">We collect and process the following information:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li><strong>Identity Data:</strong> Name, username, date of birth, gender</li>
              <li><strong>Contact Data:</strong> Email address, phone number, delivery address</li>
              <li><strong>Transaction Data:</strong> Details about payments and purchases</li>
              <li><strong>Technical Data:</strong> IP address, browser type, device information</li>
              <li><strong>Usage Data:</strong> Information about how you use our website</li>
              <li><strong>Marketing Data:</strong> Your preferences for receiving marketing communications</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-600 mb-4">We use your personal data for the following purposes:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>To process and deliver your orders</li>
              <li>To manage your account and relationship with us</li>
              <li>To send you order updates and notifications</li>
              <li>To improve our website and services</li>
              <li>To send marketing communications (with your consent)</li>
              <li>To detect and prevent fraud</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
            <p className="text-gray-600 mb-4">
              We have implemented appropriate security measures to prevent your personal data from being 
              accidentally lost, used, or accessed in an unauthorized way. We use SSL encryption to protect 
              data transmission and store your data on secure servers.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. Data Retention</h2>
            <p className="text-gray-600 mb-4">
              We will only retain your personal data for as long as necessary to fulfill the purposes we 
              collected it for, including satisfying any legal, accounting, or reporting requirements.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
            <p className="text-gray-600 mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Request access to your personal data</li>
              <li>Request correction of your personal data</li>
              <li>Request deletion of your personal data</li>
              <li>Object to processing of your personal data</li>
              <li>Request transfer of your personal data</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">7. Cookies</h2>
            <p className="text-gray-600 mb-4">
              Our website uses cookies to distinguish you from other users. This helps us provide you 
              with a good experience and allows us to improve our site. You can set your browser to 
              refuse cookies, but some features may not function properly.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">8. Third-Party Links</h2>
            <p className="text-gray-600 mb-4">
              Our website may include links to third-party websites. We are not responsible for the 
              privacy practices of these sites. We encourage you to read their privacy policies.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">9. Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about this privacy policy or our privacy practices, please contact us:
            </p>
            <ul className="list-none text-gray-600 space-y-2">
              <li><strong>Email:</strong> privacy@tryona.com</li>
              <li><strong>Phone:</strong> +92 312 1234567</li>
              <li><strong>Address:</strong> 123 Fashion Street, Gulberg III, Lahore</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;