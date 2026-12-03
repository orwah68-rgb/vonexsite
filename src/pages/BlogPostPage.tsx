import React from 'react';
import CtaBand from '../components/CtaBand';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Clock, ArrowLeft, Tag, Share2, ArrowRight, Wrench, Printer, Settings, Shield, Package } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import NotFoundPage from './NotFoundPage';

const formatDate = (d: string) =>
  new Date(d + 'T12:00:00').toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });



// Helper function to get icon for service
const getServiceIcon = (serviceName: string) => {
  if (serviceName.includes("Managed Print") || serviceName.includes("Leasing")) return <Settings className="h-5 w-5" />;
  if (serviceName.includes("Repair")) return <Wrench className="h-5 w-5" />;
  if (serviceName.includes("Equipment") || serviceName.includes("Sales")) return <Printer className="h-5 w-5" />;
  return <Package className="h-5 w-5" />;
};

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return <NotFoundPage />;
  }

  // Rotate through the list so every article is linked from other articles
  // (not always the same first three).
  const postIndex = blogPosts.findIndex(p => p.slug === slug);
  const relatedPosts = blogPosts.length > 1
    ? [1, 2, 3].map(n => blogPosts[(postIndex + n) % blogPosts.length]).filter(p => p.slug !== slug)
    : [];

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('URL copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link to="/blog" className="inline-flex items-center text-primary-300 hover:text-primary-200 mb-6 transition-colors">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Blog
            </Link>
            <span className="inline-block px-4 py-1 bg-primary-500/20 text-primary-300 text-sm font-semibold rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">{post.title}</h1>
            <div className="flex flex-wrap gap-4 md:gap-6 text-gray-300 mb-8">
              <span className="flex items-center gap-2"><User className="h-5 w-5" />{post.author}</span>
              <span className="flex items-center gap-2"><Clock className="h-5 w-5" />{post.readTime}</span>
              <button onClick={handleShare} className="flex items-center gap-2 text-primary-300 hover:text-primary-200 transition-colors">
                <Share2 className="h-5 w-5" />Share
              </button>
            </div>
            <img src={post.image} alt={post.title} className="w-full rounded-2xl shadow-lg object-cover max-h-[500px]" />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:font-bold prose-p:text-gray-700 prose-strong:text-gray-900 prose-a:text-blue-700 prose-ul:text-gray-700 prose-li:text-gray-700"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Related Service Banner */}
          {post.relatedService && (
            <div className="my-10 p-6 bg-gradient-to-r from-primary-50 to-blue-50 border-l-4 border-primary-500 rounded-r-xl">
              <div className="flex items-start gap-4 flex-wrap md:flex-nowrap">
                <div className="p-3 bg-primary-500 rounded-xl text-white">
                  {getServiceIcon(post.relatedService.name)}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 mb-1">Related Service: {post.relatedService.name}</h4>
                  <p className="text-gray-600 text-sm mb-3">{post.relatedService.description}</p>
                  <Link
                    to={post.relatedService.path}
                    className="inline-flex items-center text-primary-500 font-semibold text-sm hover:text-primary-600"
                  >
                    Learn more about {post.relatedService.name}
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, i) => (
                  <span key={i} className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                    <Tag className="h-3 w-3" />{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Service Nav Cards */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Print Services</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <Link to="/managed-print" className="group bg-gray-50 p-5 rounded-xl text-center hover:bg-primary-50 transition-colors border border-gray-200 hover:border-primary-300">
                <Settings className="h-8 w-8 text-primary-500 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 group-hover:text-primary-600">Managed Print</h4>
                <p className="text-sm text-gray-500 mt-1">One predictable monthly cost</p>
              </Link>
              <Link to="/repairs" className="group bg-gray-50 p-5 rounded-xl text-center hover:bg-primary-50 transition-colors border border-gray-200 hover:border-primary-300">
                <Wrench className="h-8 w-8 text-primary-500 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 group-hover:text-primary-600">Printer Repair</h4>
                <p className="text-sm text-gray-500 mt-1">Same business day for Saskatoon service clients</p>
              </Link>
              <Link to="/lease-rental" className="group bg-gray-50 p-5 rounded-xl text-center hover:bg-primary-50 transition-colors border border-gray-200 hover:border-primary-300">
                <Printer className="h-8 w-8 text-primary-500 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 group-hover:text-primary-600">Equipment Leasing</h4>
                <p className="text-sm text-gray-500 mt-1">Kyocera & HP leases and rentals</p>
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">More Articles You Might Like</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedPosts.map((p) => (
                  <Link
                    key={p.id}
                    to={`/blog/${p.slug}`}
                    className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <img src={p.image} alt={p.title} className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="p-4">
                      <span className="text-xs text-primary-500 font-semibold">{p.category}</span>
                      <h4 className="font-bold text-gray-900 mt-1 mb-2 group-hover:text-primary-500 transition-colors line-clamp-2">{p.title}</h4>
                      <p className="text-sm text-gray-500 line-clamp-2">{p.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <CtaBand
        title="Ready for a Free Print Assessment?"
        text="We'll show you what you're spending now and what a better setup would cost — proposal back within one business day."
        ctaLabel="Get Free Assessment"
        ctaTo="/contact?service=consultation#quote-form"
      />
    </div>
  );
}