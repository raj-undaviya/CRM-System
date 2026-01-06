import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">BI</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white">BINARY INFOTECH</span>
                <span className="text-xs text-gray-400">CRM Solutions</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4 max-w-md">
              Custom-built CRM solutions for plastics and manufacturing businesses. 
              Streamline your operations, boost productivity, and drive growth with our enterprise-grade platform.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/features" className="hover:text-blue-400 transition-colors">Features</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About CRM</Link></li>
              <li><Link to="/technology" className="hover:text-blue-400 transition-colors">Technology</Link></li>
              <li><Link to="/process" className="hover:text-blue-400 transition-colors">Development Process</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Mail size={16} className="mt-1 text-blue-400" />
                <span>info@binaryinfotech.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone size={16} className="mt-1 text-blue-400" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={16} className="mt-1 text-blue-400" />
                <span>Vapi, Gujarat, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {currentYear} Binary Infotech. All rights reserved. | CRM Solutions for Manufacturing Excellence</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
