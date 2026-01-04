import { useState, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import Loading from '../components/Loading';

const FAQ = () => {
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      category: 'Orders & Shipping',
      questions: [
        {
          q: 'How long does delivery take?',
          a: 'Standard delivery takes 3-5 business days across Pakistan. Express delivery (available in major cities) takes 1-2 business days. You will receive a tracking number once your order is dispatched.'
        },
        {
          q: 'How can I track my order?',
          a: 'Once your order is shipped, you will receive an email and SMS with your tracking number. You can use this number on our Track Order page or directly on the courier\'s website.'
        },
        {
          q: 'Do you offer free shipping?',
          a: 'Yes! We offer free standard shipping on all orders above PKR 2,000. Orders below this amount have a flat shipping fee of PKR 199.'
        },
        {
          q: 'Can I change my delivery address after placing an order?',
          a: 'You can change your delivery address within 2 hours of placing your order by contacting our customer support. After that, address changes may not be possible.'
        }
      ]
    },
    {
      category: 'Returns & Exchanges',
      questions: [
        {
          q: 'What is your return policy?',
          a: 'We offer a 30-day return policy for all unworn items with original tags attached. Items must be in their original condition. Sale items can be exchanged but not returned for refund.'
        },
        {
          q: 'How do I initiate a return?',
          a: 'Log into your account, go to Order History, select the item you want to return, and click "Request Return". You can also contact our customer support for assistance.'
        },
        {
          q: 'When will I receive my refund?',
          a: 'Refunds are processed within 5-7 business days after we receive and inspect the returned item. The amount will be credited to your original payment method.'
        },
        {
          q: 'Can I exchange for a different size?',
          a: 'Yes! Size exchanges are free. Simply initiate an exchange request and select your preferred size. We\'ll ship the new size once we receive the original item.'
        }
      ]
    },
    {
      category: 'Payment',
      questions: [
        {
          q: 'What payment methods do you accept?',
          a: 'We accept Cash on Delivery (COD), Credit/Debit Cards (Visa, Mastercard), JazzCash, EasyPaisa, and Bank Transfer.'
        },
        {
          q: 'Is Cash on Delivery available everywhere?',
          a: 'Yes, COD is available across all cities in Pakistan. A nominal COD fee of PKR 50 may apply to certain areas.'
        },
        {
          q: 'Is my payment information secure?',
          a: 'Absolutely. We use industry-standard SSL encryption to protect your payment information. We never store your complete card details on our servers.'
        }
      ]
    },
    {
      category: 'Products & Sizing',
      questions: [
        {
          q: 'How do I find my correct size?',
          a: 'Each product page has a Size Guide button that shows detailed measurements. We recommend measuring yourself and comparing with our size chart for the best fit.'
        },
        {
          q: 'Are product colors accurate?',
          a: 'We try our best to display accurate colors, but slight variations may occur due to screen settings. The product description includes the actual color name for reference.'
        },
        {
          q: 'Do you restock sold out items?',
          a: 'Popular items are often restocked. Click "Notify Me" on sold out products to receive an email when they\'re back in stock.'
        }
      ]
    },
    {
      category: 'Account',
      questions: [
        {
          q: 'How do I create an account?',
          a: 'Click on the Account icon in the header, then select "Sign Up". You can register using your email address or phone number.'
        },
        {
          q: 'I forgot my password. What should I do?',
          a: 'Click "Forgot Password" on the login page. Enter your registered email, and we\'ll send you a link to reset your password.'
        },
        {
          q: 'Can I shop without creating an account?',
          a: 'Yes, you can checkout as a guest. However, creating an account allows you to track orders, save addresses, and earn loyalty points.'
        }
      ]
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      faq => faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
             faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50" style={{ marginTop: '82px' }}>
      {/* Hero */}
      <div className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">FAQs</h1>
          <p className="text-gray-400 text-lg mb-8">Find answers to commonly asked questions</p>
          
          {/* Search */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white text-black focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="max-w-3xl mx-auto px-4 py-12">
        {filteredFaqs.map((category, catIdx) => (
          <div key={catIdx} className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-gray-900">{category.category}</h2>
            <div className="space-y-3">
              {category.questions.map((faq, faqIdx) => {
                const globalIndex = `${catIdx}-${faqIdx}`;
                return (
                  <div
                    key={faqIdx}
                    className="bg-white rounded-lg shadow-sm overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenIndex(openIndex === globalIndex ? null : globalIndex)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium text-gray-900">{faq.q}</span>
                      <ChevronDown
                        size={20}
                        className={`text-gray-500 transition-transform ${openIndex === globalIndex ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {openIndex === globalIndex && (
                      <div className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {filteredFaqs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No questions found matching "{searchQuery}"</p>
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-12 p-8 bg-yellow-50 rounded-xl text-center">
          <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
          <p className="text-gray-600 mb-4">Our support team is here to help</p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;