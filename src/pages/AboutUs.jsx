import { useState, useEffect } from 'react';
import { Users, Award, Globe, Heart } from 'lucide-react';
import Loading from '../components/Loading';

const AboutUs = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '100+', label: 'Store Locations' },
    { number: '500+', label: 'Products' },
    { number: '10+', label: 'Years Experience' },
  ];

  const values = [
    { icon: Award, title: 'Quality First', desc: 'We never compromise on the quality of our products.' },
    { icon: Heart, title: 'Customer Love', desc: 'Our customers are at the heart of everything we do.' },
    { icon: Globe, title: 'Sustainability', desc: 'Committed to eco-friendly and sustainable practices.' },
    { icon: Users, title: 'Community', desc: 'Building a community of fashion-forward individuals.' },
  ];

  return (
    <div className="min-h-screen bg-white" style={{ marginTop: '82px' }}>
      {/* Hero */}
      <div className="relative h-[50vh] bg-black">
        <img
          src="https://picsum.photos/seed/about/1600/800"
          alt="About TRYONA"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">About TRYONA</h1>
            <p className="text-xl text-gray-300">Fashion for Everyone</p>
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Founded in 2014, TRYONA began with a simple vision: to make premium fashion accessible to everyone. 
            What started as a small boutique in Lahore has grown into one of Pakistan's most loved fashion brands.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            We believe that style shouldn't be limited by budget. That's why we work tirelessly to bring you 
            the latest trends at prices that won't break the bank. Our team of designers draws inspiration 
            from global fashion capitals while staying true to our Pakistani roots.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Today, TRYONA serves thousands of customers across Pakistan, offering a wide range of clothing 
            for men, women, and kids. We're proud to be a part of your style journey.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-black text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, idx) => (
            <div key={idx} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-yellow-50 transition-colors">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <value.icon size={28} className="text-black" />
              </div>
              <h3 className="font-bold text-lg mb-2">{value.title}</h3>
              <p className="text-gray-600 text-sm">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Leadership Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Ahmed Khan', role: 'Founder & CEO', image: 'https://picsum.photos/seed/team1/300/300' },
              { name: 'Sara Ali', role: 'Creative Director', image: 'https://picsum.photos/seed/team2/300/300' },
              { name: 'Usman Malik', role: 'Head of Operations', image: 'https://picsum.photos/seed/team3/300/300' },
            ].map((member, idx) => (
              <div key={idx} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-bold text-lg">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;