import { useState, useEffect } from 'react';
import Loading from '../components/Loading';

const TermsConditions = () => {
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
          <h1 className="text-4xl font-bold">Terms & Conditions</h1>
          <p className="text-gray-400 mt-2">Last updated: January 1, 2024</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-600 mb-4">
              By accessing and using TRYONA's website and services, you agree to be bound by these 
              Terms and Conditions. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. Use of Website</h2>
            <p className="text-gray-600 mb-4">You agree to use our website only for lawful purposes and in a way that does not:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Infringe on the rights of others</li>
              <li>Restrict or inhibit anyone's use of the website</li>
              <li>Attempt to gain unauthorized access to any part of the website</li>
              <li>Use any automated means to access the website</li>
              <li>Transmit any viruses or malicious code</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. Products and Pricing</h2>
            <p className="text-gray-600 mb-4">
              We make every effort to display accurate product information and pricing. However, we 
              reserve the right to correct any errors and to change prices without prior notice. 
              In the event of a pricing error, we will contact you before processing your order.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. Orders and Payment</h2>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>All orders are subject to availability and acceptance</li>
              <li>We reserve the right to refuse or cancel any order</li>
              <li>Payment must be made in full before dispatch (except COD orders)</li>
              <li>Prices are displayed in Pakistani Rupees (PKR)</li>
              <li>You must provide accurate billing and delivery information</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. Delivery</h2>
            <p className="text-gray-600 mb-4">
              We aim to deliver within the estimated timeframes, but delivery times are not guaranteed. 
              Risk of loss passes to you upon delivery. We are not responsible for delays caused by 
              courier services or circumstances beyond our control.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">6. Returns and Refunds</h2>
            <p className="text-gray-600 mb-4">
              Please refer to our Return Policy for detailed information about returns and refunds. 
              Items must be returned in original condition with tags attached within 30 days of purchase.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">7. Intellectual Property</h2>
            <p className="text-gray-600 mb-4">
              All content on this website, including text, graphics, logos, images, and software, is 
              the property of TRYONA and protected by intellectual property laws. You may not reproduce, 
              distribute, or create derivative works without our written permission.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">8. User Accounts</h2>
            <p className="text-gray-600 mb-4">
              You are responsible for maintaining the confidentiality of your account credentials and 
              for all activities under your account. You must notify us immediately of any unauthorized 
              use of your account.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">9. Limitation of Liability</h2>
            <p className="text-gray-600 mb-4">
              TRYONA shall not be liable for any indirect, incidental, special, or consequential damages 
              arising from your use of our website or products. Our total liability shall not exceed the 
              amount paid for the product in question.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">10. Changes to Terms</h2>
            <p className="text-gray-600 mb-4">
              We reserve the right to modify these terms at any time. Changes will be effective immediately 
              upon posting on the website. Your continued use constitutes acceptance of the modified terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">11. Governing Law</h2>
            <p className="text-gray-600 mb-4">
              These terms shall be governed by and construed in accordance with the laws of Pakistan. 
              Any disputes shall be subject to the exclusive jurisdiction of the courts in Lahore, Pakistan.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">12. Contact</h2>
            <p className="text-gray-600 mb-4">
              For questions about these Terms and Conditions, please contact us at:
            </p>
            <ul className="list-none text-gray-600 space-y-2">
              <li><strong>Email:</strong> legal@tryona.com</li>
              <li><strong>Phone:</strong> +92 312 1234567</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;