import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Instagram, Facebook, Youtube, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [expandedSection, setExpandedSection] = useState(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  const handleLinkClick = (href) => {
    navigate(href);
    window.scrollTo(0, 0);
  };

  const footerLinks = {
    shop: {
      title: 'SHOP',
      links: [
        { name: 'Men', href: '/gender/men' },
        { name: 'Women', href: '/gender/women' },
        { name: 'Kids', href: '/gender/kids' },
        { name: 'New Arrivals', href: '/new-arrivals' },
        { name: 'Sale', href: '/sale' },
      ],
    },
    help: {
      title: 'HELP',
      links: [
        { name: 'Track Order', href: '/track-order' },
        { name: 'Shipping & Delivery', href: '/shipping' },
        { name: 'Returns & Exchange', href: '/returns' },
        { name: 'FAQs', href: '/faqs' },
        { name: 'Size Guide', href: '/size-guide' },
      ],
    },
    company: {
      title: 'COMPANY',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Store Locator', href: '/stores' },
        { name: 'Careers', href: '/careers' },
        { name: 'Contact Us', href: '/contact' },
        { name: 'Blog', href: '/blog' },
      ],
    },
    legal: {
      title: 'LEGAL',
      links: [
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Refund Policy', href: '/refund' },
        { name: 'Cookie Policy', href: '/cookies' },
      ],
    },
  };

  return (
    <footer className="bg-[#000000] text-white">
      {/* Newsletter */}
      <div className="bg-yellow-400 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-black font-bold text-lg">Subscribe & Get 10% Off</h3>
              <p className="text-black/60 text-sm">Join our newsletter for exclusive updates</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-2.5 rounded bg-white text-black text-sm focus:outline-none"
                required
              />
              <button type="submit" className="px-5 py-2.5 bg-black text-white font-medium rounded text-sm hover:bg-gray-800">
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-black tracking-[0.15em] text-yellow-400 mb-3">TRYONA</h2>
            <p className="text-gray-400 text-sm mb-4">Premium fashion for everyone.</p>
            <div className="flex gap-2">
              {[Instagram, Facebook, Youtube, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded-full hover:bg-yellow-400 hover:text-black transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:grid md:col-span-4 md:grid-cols-4 gap-8">
            {Object.values(footerLinks).map((section) => (
              <div key={section.title}>
                <h4 className="font-bold text-sm mb-3 tracking-wide">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <button
                        onClick={() => handleLinkClick(link.href)}
                        className="text-gray-400 text-sm hover:text-yellow-400 transition-colors text-left"
                      >
                        {link.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Mobile Accordion */}
          <div className="md:hidden col-span-1 border-t border-gray-800">
            {Object.entries(footerLinks).map(([key, section]) => (
              <div key={key} className="border-b border-gray-800">
                <button
                  onClick={() => setExpandedSection(expandedSection === key ? null : key)}
                  className="w-full flex items-center justify-between py-3 text-sm font-bold"
                >
                  {section.title}
                  <ChevronDown size={16} className={`transition-transform ${expandedSection === key ? 'rotate-180' : ''}`} />
                </button>
                {expandedSection === key && (
                  <ul className="pb-3 space-y-2">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <button
                          onClick={() => handleLinkClick(link.href)}
                          className="text-gray-400 text-sm hover:text-yellow-400"
                        >
                          {link.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="mt-8 pt-6 border-t border-gray-800 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Phone size={16} className="text-yellow-400" />
            +92 312 XXXXXXX
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Mail size={16} className="text-yellow-400" />
            support@tryona.com
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <MapPin size={16} className="text-yellow-400" />
            Lahore, Pakistan
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-gray-500 text-xs text-center md:text-left">© 2024 TRYONA. All Rights Reserved.</p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-gray-500 text-xs">We Accept:</span>
            {['Visa', 'MC', 'JCash', 'EP'].map((m) => (
              <span key={m} className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;