import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';
import Loading from '../components/Loading';

const Blog = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const blogPosts = [
    {
      id: 1,
      title: 'Winter Fashion Trends 2024: Stay Stylish in the Cold',
      excerpt: 'Discover the hottest winter fashion trends that will keep you warm and stylish this season. From cozy knits to statement coats.',
      image: 'https://picsum.photos/seed/blog1/800/500',
      author: 'Sarah Ahmed',
      date: 'Dec 28, 2024',
      readTime: '5 min read',
      category: 'Fashion Trends'
    },
    {
      id: 2,
      title: 'How to Build a Capsule Wardrobe: A Complete Guide',
      excerpt: 'Learn how to create a versatile capsule wardrobe that maximizes your style options while minimizing clutter.',
      image: 'https://picsum.photos/seed/blog2/800/500',
      author: 'Ali Hassan',
      date: 'Dec 25, 2024',
      readTime: '8 min read',
      category: 'Style Guide'
    },
    {
      id: 3,
      title: 'Sustainable Fashion: Making Eco-Friendly Choices',
      excerpt: 'Explore how you can make more sustainable fashion choices without compromising on style or quality.',
      image: 'https://picsum.photos/seed/blog3/800/500',
      author: 'Fatima Khan',
      date: 'Dec 20, 2024',
      readTime: '6 min read',
      category: 'Sustainability'
    },
    {
      id: 4,
      title: 'The Ultimate Guide to Men\'s Formal Wear',
      excerpt: 'From business meetings to black-tie events, master the art of dressing formally with our comprehensive guide.',
      image: 'https://picsum.photos/seed/blog4/800/500',
      author: 'Omar Sheikh',
      date: 'Dec 15, 2024',
      readTime: '7 min read',
      category: 'Men\'s Fashion'
    },
    {
      id: 5,
      title: 'Kids Fashion: Comfort Meets Style',
      excerpt: 'Dress your little ones in comfortable yet stylish outfits that allow them to play freely while looking adorable.',
      image: 'https://picsum.photos/seed/blog5/800/500',
      author: 'Ayesha Malik',
      date: 'Dec 10, 2024',
      readTime: '4 min read',
      category: 'Kids Fashion'
    },
    {
      id: 6,
      title: 'Accessorize Like a Pro: Tips and Tricks',
      excerpt: 'Learn how to elevate any outfit with the right accessories. From watches to bags, we cover it all.',
      image: 'https://picsum.photos/seed/blog6/800/500',
      author: 'Zain Ali',
      date: 'Dec 5, 2024',
      readTime: '5 min read',
      category: 'Accessories'
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50" style={{ marginTop: '82px' }}>
      {/* Hero Section */}
      <div className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">TRYONA Blog</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Fashion tips, style guides, and the latest trends to keep you looking your best.
          </p>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
              onClick={() => navigate(`/blog/${post.id}`)}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <User size={14} />
                      {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {post.date}
                    </span>
                  </div>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;