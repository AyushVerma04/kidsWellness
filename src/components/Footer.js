import React from 'react';
import { FaHeart, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    "About Us",
    "Services", 
    "Contact",
    "Privacy Policy",
    "Terms of Service"
  ];

  const services = [
    "Individual Therapy",
    "Family Counseling",
    "Couples Therapy",
    "Online Sessions",
    "Group Therapy"
  ];

  const socialLinks = [
    { icon: FaFacebookF, name: "Facebook" },
    { icon: FaTwitter, name: "Twitter" },
    { icon: FaInstagram, name: "Instagram" },
    { icon: FaLinkedinIn, name: "LinkedIn" }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4 animate-fade-in">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-white">
                  TopMindCare
                </h3>
                <p className="text-gray-400 text-sm">
                  Mental Health & Wellness
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm leading-relaxed">
              Professional mental health care that empowers individuals and families 
              to achieve emotional wellness and personal growth.
            </p>

            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <div
                    key={index}
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300 cursor-pointer hover-scale"
                  >
                    <Icon className="text-white text-sm" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 animate-fade-in animation-delay-200">
            <h4 className="text-lg font-heading font-bold text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4 animate-fade-in animation-delay-400">
            <h4 className="text-lg font-heading font-bold text-white">
              Our Services
            </h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 animate-fade-in animation-delay-600">
            <h4 className="text-lg font-heading font-bold text-white">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <FaPhone className="text-blue-400 text-sm" />
                <span className="text-gray-300 text-sm">+1 (234) 567-890</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-blue-400 text-sm" />
                <span className="text-gray-300 text-sm">info@topmindcare.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-blue-400 text-sm mt-1" />
                <span className="text-gray-300 text-sm">
                  123 Wellness Street<br />
                  Health City, HC 12345
                </span>
              </div>
            </div>

            {/* Emergency Notice */}
            <div className="bg-red-600 rounded-lg p-3 mt-4">
              <h5 className="font-bold text-white text-sm mb-1">
                24/7 Crisis Support
              </h5>
              <p className="text-red-100 text-xs mb-1">
                Emergency line: (234) 567-8911
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} TopMindCare. All rights reserved.
            </div>

            {/* Trust Badges */}
            <div className="flex items-center space-x-4 text-gray-400 text-sm">
              <span className="flex items-center space-x-2">
                <FaHeart className="text-red-400" />
                <span>HIPAA Compliant</span>
              </span>
              <span>•</span>
              <span>Licensed Professionals</span>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-4 pt-4 border-t border-gray-800">
            <p className="text-gray-500 text-xs text-center">
              This website is for informational purposes only. If you are experiencing a mental health emergency, 
              please call 911 or go to your nearest emergency room immediately.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
