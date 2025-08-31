import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaPhone, FaEnvelope } from 'react-icons/fa';
import FreeTrialForm from './FreeTrialForm';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isTrialFormOpen, setIsTrialFormOpen] = useState(false);

  const openTrialForm = () => {
    setIsTrialFormOpen(true);
    setIsMenuOpen(false); // Close mobile menu if open
  };

  const closeTrialForm = () => {
    setIsTrialFormOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Features', href: '#features' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-medium backdrop-blur-sm' : 'bg-white shadow-sm'
    }`}>
      {/* Top Bar */}
      <div className="bg-blue-600 text-white py-2">
        <div className="container-custom">
          <div className="flex justify-between items-center text-sm">
            <div className="flex space-x-6">
              <a href="tel:+1234567890" className="flex items-center space-x-2 hover:text-blue-100 transition-colors">
                <FaPhone className="text-xs" />
                <span>+1 (234) 567-890</span>
              </a>
              <a href="mailto:info@topmindcare.com" className="flex items-center space-x-2 hover:text-blue-100 transition-colors">
                <FaEnvelope className="text-xs" />
                <span>info@topmindcare.com</span>
              </a>
            </div>
            <div className="hidden md:block">
              <span>Professional Mental Health Care</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="py-4">
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div>
                <h1 className="text-2xl font-heading font-bold text-blue-700">
                  TopMindCare
                </h1>
                <p className="text-xs text-gray-600">
                  Mental Health & Wellness
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="font-medium transition-colors hover:text-blue-600 text-gray-700"
                >
                  {item.name}
                </a>
              ))}
              <button 
                onClick={openTrialForm}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                Start Free Trial
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden bg-white shadow-medium`}>
          <div className="container-custom py-4">
            <div className="space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block text-gray-700 hover:text-blue-600 font-medium transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <button 
                onClick={openTrialForm}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-xl w-full mt-4 transition-all duration-300"
              >
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Free Trial Form Modal */}
      <FreeTrialForm isOpen={isTrialFormOpen} onClose={closeTrialForm} />
    </header>
  );
};

export default Header;
