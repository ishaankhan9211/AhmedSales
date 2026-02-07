import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Users, Award, TrendingUp } from 'lucide-react';
import { companyInfo } from '../data/mockData';

export const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1508193638397-1c4234db14d8)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-emerald-800/85 to-emerald-950/90" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="mb-8 animate-fade-in">
            <img 
              src={companyInfo.logo} 
              alt={companyInfo.name}
              className="h-24 w-24 mx-auto mb-6 object-contain bg-white/10 backdrop-blur-sm rounded-full p-3 border-2 border-white/20"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-slide-up">
            Premium Forest Products<br />
            <span className="text-emerald-300">Wholesale Supplier</span>
          </h1>
          <p className="text-xl md:text-2xl text-emerald-50 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up-delay">
            Quality and Trust - Your nationwide partner for authentic Salai, Gond, Guggul, Honey, Musli and more
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up-delay-2">
            <Link 
              to="/products"
              className="group px-8 py-4 bg-white text-emerald-800 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              Explore Products
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/contact"
              className="px-8 py-4 bg-emerald-700/50 backdrop-blur-sm text-white border-2 border-white/30 rounded-full font-semibold text-lg hover:bg-emerald-600/60 hover:border-white/50 transition-all duration-300 shadow-lg"
            >
              Get Quotation
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: ShoppingBag, label: '5+ Products', desc: 'Premium Range' },
              { icon: Users, label: '500+ Dealers', desc: 'Nationwide' },
              { icon: Award, label: 'Quality', desc: 'Assured' },
              { icon: TrendingUp, label: 'Growing', desc: 'Business' }
            ].map((stat, idx) => (
              <div 
                key={idx}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 hover:scale-105"
              >
                <stat.icon className="w-8 h-8 text-emerald-300 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white mb-1">{stat.label}</div>
                <div className="text-emerald-200 text-sm">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-white via-emerald-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
              Why Choose Ahmed Sales?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your trusted partner in authentic forest products distribution
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyInfo.certifications.map((cert, idx) => (
              <div 
                key={idx}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-emerald-600"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{cert}</h3>
                <p className="text-gray-600">
                  Committed to excellence in every aspect of our business
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 80%, white 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Place Your Order?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Contact us today for competitive wholesale prices and nationwide delivery
          </p>
          <Link 
            to="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-emerald-800 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
          >
            Get In Touch
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
