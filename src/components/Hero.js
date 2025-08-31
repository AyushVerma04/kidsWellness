import React, { useState } from 'react';
import { FaPlay, FaStar, FaAward, FaHeart, FaCheckCircle, FaCalendarAlt } from 'react-icons/fa';
import FreeTrialForm from './FreeTrialForm';

const Hero = () => {
  const [isTrialFormOpen, setIsTrialFormOpen] = useState(false);

  const openTrialForm = () => {
    setIsTrialFormOpen(true);
  };

  const closeTrialForm = () => {
    setIsTrialFormOpen(false);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-white overflow-hidden pt-32">
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-in-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-600 rounded-full px-4 py-2 border border-blue-200">
              <FaStar className="text-yellow-500" />
              <span className="text-sm font-medium">Trusted by 10,000+ clients</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-heading font-bold leading-tight text-gray-900">
                Take Care of Your
                <span className="block text-blue-600">
                  Mental Health
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Professional counseling and therapy services to help you overcome challenges and achieve emotional wellness.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-3 animate-slide-up animation-delay-400">
              <div className="flex items-center space-x-3 hover-lift">
                <FaCheckCircle className="text-green-500 text-lg animate-pulse" />
                <span className="text-gray-700">Licensed professional therapists</span>
              </div>
              <div className="flex items-center space-x-3 hover-lift">
                <FaCheckCircle className="text-green-500 text-lg animate-pulse animation-delay-200" />
                <span className="text-gray-700">Flexible online and in-person sessions</span>
              </div>
              <div className="flex items-center space-x-3 hover-lift">
                <FaCheckCircle className="text-green-500 text-lg animate-pulse animation-delay-400" />
                <span className="text-gray-700">Insurance accepted</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up animation-delay-600">
              <button 
                onClick={openTrialForm}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl flex items-center justify-center space-x-2 text-lg transition-all duration-300 transform hover:scale-105 hover-scale"
              >
                <FaCalendarAlt />
                <span>Book Free Consultation</span>
              </button>
              <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-4 px-8 rounded-xl flex items-center justify-center space-x-2 text-lg transition-all duration-300 hover-scale">
                <FaPlay />
                <span>Watch Video</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">10k+</div>
                <div className="text-gray-600 text-sm">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">15+</div>
                <div className="text-gray-600 text-sm">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">98%</div>
                <div className="text-gray-600 text-sm">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right Content - Therapist Card */}
          <div className="relative animate-slide-in-right">
            <div className="relative">
              {/* Main Therapist Card */}
              <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <div className="space-y-6">
                  {/* Therapist Profile */}
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">Dr</span>
                    </div>
                    <h3 className="font-bold text-xl text-gray-900 mb-1">Dr. Sarah Johnson</h3>
                    <p className="text-blue-600 font-medium">Licensed Clinical Psychologist</p>
                    <div className="flex justify-center items-center space-x-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className="text-yellow-400 text-sm" />
                      ))}
                      <span className="text-gray-600 text-sm ml-2">4.9 (127 reviews)</span>
                    </div>
                  </div>

                  {/* Specializations */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Specializations:</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-700 text-sm">Anxiety & Depression</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700 text-sm">Relationship Counseling</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span className="text-gray-700 text-sm">Trauma Recovery</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-gray-700 text-sm">Family Therapy</span>
                      </div>
                    </div>
                  </div>

                  {/* Availability */}
                  <div className="bg-green-50 p-4 rounded-xl">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-green-700 font-medium text-sm">Available Today</span>
                    </div>
                    <p className="text-green-600 text-sm">Next appointment: 2:00 PM</p>
                  </div>

                  {/* Book Button */}
                  <button 
                    onClick={openTrialForm}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300"
                  >
                    Book Session - $120
                  </button>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                <FaAward className="text-white text-xl" />
              </div>
              
              <div className="absolute -bottom-4 -left-4 w-14 h-14 bg-pink-500 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
                <FaHeart className="text-white text-lg" />
              </div>

              {/* Testimonial Bubble */}
              <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 bg-white p-4 rounded-2xl shadow-lg border border-gray-100 max-w-xs animate-slide-in-left animation-delay-800 hover-lift">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  <div>
                    <p className="text-xs font-medium text-gray-900">Michael R.</p>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className="text-yellow-400 text-xs" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-600">"Dr. Johnson helped me overcome my anxiety. Highly recommended!"</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-blue-100 rounded-full opacity-50"></div>
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-purple-100 rounded-full opacity-50"></div>
      <div className="absolute top-1/2 right-10 w-16 h-16 bg-yellow-100 rounded-full opacity-50"></div>

      {/* Free Trial Form Modal */}
      <FreeTrialForm isOpen={isTrialFormOpen} onClose={closeTrialForm} />
    </section>
  );
};

export default Hero;
