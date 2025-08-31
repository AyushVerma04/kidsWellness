import React, { useState } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Professional",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b2e5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      text: "TopMindCare has been a lifesaver for me. Dr. Smith helped me work through my anxiety and gave me practical tools I use every day. The online sessions were so convenient and made it easy to fit therapy into my busy schedule.",
      achievement: "Overcame Social Anxiety"
    },
    {
      name: "Michael Rodriguez",
      role: "Software Engineer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      text: "After struggling with depression for years, I finally found the help I needed at TopMindCare. The therapists are incredibly knowledgeable and compassionate. I've made more progress in 6 months than I had in years of trying to handle it alone.",
      achievement: "Improved Work-Life Balance"
    },
    {
      name: "Emily Chen",
      role: "Teacher & Mother",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      text: "The family counseling sessions have transformed our household. We learned better communication skills and now have family meetings where everyone feels heard. Our kids are happier and so are we!",
      achievement: "Strengthened Family Bonds"
    },
    {
      name: "David Thompson",
      role: "Small Business Owner",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      text: "I was skeptical about therapy at first, but TopMindCare made me feel comfortable from day one. The CBT techniques I learned have helped me manage stress and make better decisions in both my personal and professional life.",
      achievement: "Better Stress Management"
    },
    {
      name: "Lisa Martinez",
      role: "College Student",
      image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      text: "The support group sessions have been amazing! Meeting other people going through similar challenges made me feel less alone. The group leaders are fantastic at facilitating meaningful discussions and activities.",
      achievement: "Built Confidence & Support Network"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full mb-6">
            <FaStar className="text-sm" />
            <span className="text-sm font-medium">Client Stories</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-secondary-800 mb-6">
            What Our Clients
            <span className="text-gradient block">Say About Us</span>
          </h2>
          <p className="text-xl text-secondary-600 leading-relaxed">
            Real stories from real people who have transformed their lives 
            through our mental health services and support.
          </p>
        </div>

        {/* Main Testimonial Card */}
        <div className="relative max-w-4xl mx-auto mb-12">
          <div className="card p-8 lg:p-12 bg-gradient-to-br from-primary-50 to-accent-50 animate-fade-in">
            {/* Quote Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center">
                <FaQuoteLeft className="text-white text-2xl" />
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="text-center mb-8">
              <p className="text-xl lg:text-2xl text-secondary-700 leading-relaxed mb-6 italic">
                "{testimonials[currentIndex].text}"
              </p>
              
              {/* Rating */}
              <div className="flex justify-center space-x-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-xl" />
                ))}
              </div>

              {/* Client Info */}
              <div className="flex items-center justify-center space-x-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-medium"
                />
                <div className="text-left">
                  <h4 className="text-xl font-heading font-bold text-secondary-800">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-secondary-600">{testimonials[currentIndex].role}</p>
                  <p className="text-primary-600 font-medium text-sm">
                    {testimonials[currentIndex].achievement}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-110"
              >
                <FaChevronLeft className="text-primary-600" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-110"
              >
                <FaChevronRight className="text-primary-600" />
              </button>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-primary-600 scale-125' : 'bg-secondary-300 hover:bg-secondary-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Testimonial Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={index}
              className="card p-6 hover:shadow-medium transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h5 className="font-semibold text-secondary-800">{testimonial.name}</h5>
                  <p className="text-secondary-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex space-x-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-sm" />
                ))}
              </div>
              <p className="text-secondary-700 text-sm leading-relaxed">
                {testimonial.text.substring(0, 120)}...
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="card p-8 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="animate-slide-up">
              <div className="text-4xl font-bold mb-2">5000+</div>
              <div className="text-primary-100">Happy Clients</div>
            </div>
            <div className="animate-slide-up animation-delay-200">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-primary-100">Success Rate</div>
            </div>
            <div className="animate-slide-up animation-delay-400">
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-primary-100">Years Experience</div>
            </div>
            <div className="animate-slide-up animation-delay-600">
              <div className="text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-primary-100">Average Rating</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-heading font-bold text-secondary-800 mb-4">
            Ready to Start Your Own Success Story?
          </h3>
          <p className="text-secondary-600 mb-6 max-w-2xl mx-auto">
            Join thousands of satisfied clients who have found healing, growth, and 
            happiness through our comprehensive mental health services.
          </p>
          <button className="btn-primary text-lg px-8 py-4">
            Begin Your Journey Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
