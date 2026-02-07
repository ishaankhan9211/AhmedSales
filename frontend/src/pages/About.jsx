import React from 'react';
import { Award, Target, Shield, TrendingUp, CheckCircle } from 'lucide-react';
import { companyInfo } from '../data/mockData';

export const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <img 
            src={companyInfo.logo} 
            alt={companyInfo.name}
            className="h-20 w-20 mx-auto mb-6 object-contain bg-white/10 backdrop-blur-sm rounded-full p-2 border-2 border-white/30"
          />
          <h1 className="text-5xl font-bold mb-4">About {companyInfo.name}</h1>
          <p className="text-2xl text-emerald-100 italic">{companyInfo.tagline}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4">
        {/* Company Story */}
        <section className="mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-emerald-900 mb-6">Our Story</h2>
              <div className="prose prose-lg text-gray-700 space-y-4">
                {companyInfo.about.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
            </div>
            <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1634053501878-ec6be07f21db"
                alt="Forest Products"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 to-transparent" />
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold text-emerald-900 text-center mb-12">
            Our Mission & Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                description: 'To provide authentic, high-quality forest products to dealers nationwide while maintaining sustainable sourcing practices'
              },
              {
                icon: Shield,
                title: 'Quality Assurance',
                description: 'Every product undergoes rigorous quality checks to ensure you receive only the best'
              },
              {
                icon: TrendingUp,
                title: 'Growth Together',
                description: 'We believe in growing together with our dealer partners through trust and mutual success'
              },
              {
                icon: Award,
                title: 'Excellence',
                description: 'Committed to excellence in product quality, service delivery, and customer satisfaction'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-emerald-600"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mb-20 bg-gradient-to-br from-emerald-50 to-white rounded-3xl p-12">
          <h2 className="text-4xl font-bold text-emerald-900 text-center mb-12">
            Why Dealers Trust Us
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {companyInfo.certifications.map((cert, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{cert}</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Certified and verified for your peace of mind
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Business Details */}
        <section className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-800 rounded-3xl p-12 text-white shadow-2xl">
          <h2 className="text-3xl font-bold text-center mb-10">Business Information</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-4 text-emerald-100">Company Details</h3>
              <div className="space-y-3 text-emerald-50">
                <p><span className="font-semibold">Firm Name:</span> {companyInfo.name}</p>
                <p><span className="font-semibold">Email:</span> {companyInfo.email}</p>
                <p><span className="font-semibold">Phone:</span> {companyInfo.phone}</p>
                <p className="pt-3 border-t border-white/20">
                  <span className="font-semibold block mb-2">GST Details:</span>
                  {companyInfo.gst}
                </p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-4 text-emerald-100">Registered Address</h3>
              <div className="space-y-2 text-emerald-50">
                <p className="font-medium">{companyInfo.address.line1}</p>
                <p>{companyInfo.address.line2}</p>
                <p>{companyInfo.address.city}, {companyInfo.address.state}</p>
                <p>{companyInfo.address.pincode}</p>
                <p className="font-semibold pt-3 border-t border-white/20">{companyInfo.address.country}</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <p className="text-emerald-100 text-lg">
              For any queries or business inquiries, feel free to reach out to us
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
