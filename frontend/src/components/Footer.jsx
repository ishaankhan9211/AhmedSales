import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';
import { companyInfo } from '../data/mockData';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img 
              src={companyInfo.logo} 
              alt={companyInfo.name}
              className="h-16 w-16 object-contain bg-white rounded-lg p-2"
            />
            <h3 className="text-xl font-bold">{companyInfo.name}</h3>
            <p className="text-emerald-100 text-sm leading-relaxed">
              Your trusted partner for premium quality forest products. Serving dealers nationwide with authenticity and reliability.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-emerald-700 pb-2">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-emerald-100 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-emerald-100 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Wholesale Products
                </Link>
              </li>
              <li>
                <Link to="/retail" className="text-emerald-100 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Retail Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-emerald-100 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-emerald-100 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="text-emerald-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300 font-semibold">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-emerald-700 pb-2">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                <a href={`tel:${companyInfo.phone}`} className="text-emerald-100 hover:text-white transition-colors">
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="text-emerald-100 hover:text-white transition-colors break-all">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                <div className="text-emerald-100 text-sm">
                  <p>{companyInfo.gst}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-emerald-700 pb-2">Our Address</h4>
            <div className="text-emerald-100 text-sm space-y-1">
              <p className="font-medium">{companyInfo.address.line1}</p>
              <p>{companyInfo.address.line2}</p>
              <p>{companyInfo.address.city}, {companyInfo.address.state}</p>
              <p>{companyInfo.address.pincode}</p>
              <p className="font-medium mt-2">{companyInfo.address.country}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-emerald-700 pt-6 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-emerald-200 text-sm text-center md:text-left">
              © {currentYear} {companyInfo.name}. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-emerald-700 hover:bg-emerald-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-emerald-700 hover:bg-emerald-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-emerald-700 hover:bg-emerald-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
