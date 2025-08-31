import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaGraduationCap, FaCommentDots, FaPaperPlane } from 'react-icons/fa';
import Modal from './Modal';

const FreeTrialForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    class: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Free Trial Form submitted:', formData);
    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds and close modal
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        class: '',
        message: ''
      });
      onClose();
    }, 3000);
  };

  const classOptions = [
    "Individual Therapy Session",
    "Family Counseling Session", 
    "Couples Therapy Session",
    "Group Therapy Session",
    "Online Consultation",
    "Wellness Workshop",
    "Mindfulness Class",
    "Stress Management Session"
  ];

  if (isSubmitted) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Thank You!">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h4 className="text-xl font-heading font-bold text-secondary-800">
            Registration Successful!
          </h4>
          <p className="text-secondary-600">
            Thank you for registering for your free trial session. We'll contact you within 24 hours to schedule your appointment.
          </p>
          <div className="bg-primary-50 p-4 rounded-xl">
            <p className="text-primary-700 text-sm">
              Check your email for confirmation details and preparation instructions.
            </p>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Start Your Free Trial">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Intro Text */}
        <div className="text-center space-y-2">
          <p className="text-secondary-600">
            Take the first step towards better mental health with a complimentary consultation session.
          </p>
          <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">
            <span>✨ Completely Free • No Commitment</span>
          </div>
        </div>

        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-secondary-700 mb-2">
            <FaUser className="inline mr-2 text-primary-600" />
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="Enter your full name"
          />
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-2">
            <FaEnvelope className="inline mr-2 text-primary-600" />
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="your@email.com"
          />
        </div>

        {/* Phone Field */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-secondary-700 mb-2">
            <FaPhone className="inline mr-2 text-primary-600" />
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="(234) 567-890"
          />
        </div>

        {/* Class Selection */}
        <div>
          <label htmlFor="class" className="block text-sm font-medium text-secondary-700 mb-2">
            <FaGraduationCap className="inline mr-2 text-primary-600" />
            Preferred Trial Session *
          </label>
          <select
            id="class"
            name="class"
            value={formData.class}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          >
            <option value="">Select a session type</option>
            {classOptions.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Message Field */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-secondary-700 mb-2">
            <FaCommentDots className="inline mr-2 text-primary-600" />
            Tell us about your goals (Optional)
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
            placeholder="What would you like to work on or achieve through therapy? Any specific concerns or goals you'd like to share..."
          ></textarea>
        </div>

        {/* Privacy Notice */}
        <div className="bg-secondary-50 p-4 rounded-xl">
          <p className="text-secondary-700 text-sm">
            🔒 Your information is completely secure and confidential. We follow strict HIPAA compliance standards and will only use this information to contact you about your free trial session.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-medium text-lg transition-all duration-300 ${
            isSubmitting
              ? 'bg-gray-400 cursor-not-allowed'
              : 'btn-primary hover:transform hover:scale-105'
          }`}
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <FaPaperPlane />
              <span>Start My Free Trial</span>
            </>
          )}
        </button>

        {/* Footer Note */}
        <div className="text-center">
          <p className="text-secondary-500 text-xs">
            By submitting this form, you agree to be contacted by our team to schedule your free consultation session.
          </p>
        </div>
      </form>
    </Modal>
  );
};

export default FreeTrialForm;
