import React from 'react';
import { FaClock, FaShieldAlt, FaUserMd, FaMobile, FaCalendarCheck, FaComments } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: FaClock,
      title: "24/7 Crisis Support",
      description: "Round-the-clock emergency support when you need it most.",
      color: "red"
    },
    {
      icon: FaShieldAlt,
      title: "Complete Confidentiality",
      description: "Your privacy is protected with the highest security standards.",
      color: "green"
    },
    {
      icon: FaUserMd,
      title: "Licensed Professionals",
      description: "All therapists are licensed and have extensive experience.",
      color: "blue"
    },
    {
      icon: FaMobile,
      title: "Mobile App Access",
      description: "Access your therapy resources anytime with our mobile app.",
      color: "purple"
    },
    {
      icon: FaCalendarCheck,
      title: "Flexible Scheduling",
      description: "Book appointments that fit your busy lifestyle and schedule.",
      color: "orange"
    },
    {
      icon: FaComments,
      title: "Multiple Communication Options",
      description: "Video calls, phone sessions, or secure messaging options.",
      color: "teal"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      red: { bg: "bg-red-100", text: "text-red-600", gradient: "from-red-500 to-red-600" },
      green: { bg: "bg-green-100", text: "text-green-600", gradient: "from-green-500 to-green-600" },
      blue: { bg: "bg-blue-100", text: "text-blue-600", gradient: "from-blue-500 to-blue-600" },
      purple: { bg: "bg-purple-100", text: "text-purple-600", gradient: "from-purple-500 to-purple-600" },
      orange: { bg: "bg-orange-100", text: "text-orange-600", gradient: "from-orange-500 to-orange-600" },
      teal: { bg: "bg-teal-100", text: "text-teal-600", gradient: "from-teal-500 to-teal-600" }
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section id="features" className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full mb-6">
            <FaShieldAlt className="text-sm" />
            <span className="text-sm font-medium">Why Choose Us</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-secondary-800 mb-6">
            Features That Make
            <span className="text-gradient block">Us Different</span>
          </h2>
          <p className="text-xl text-secondary-600 leading-relaxed">
            We combine cutting-edge technology with compassionate care to provide 
            the best possible mental health experience for our clients.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const colors = getColorClasses(feature.color);
            
            return (
              <div
                key={index}
                className="group card p-8 hover:shadow-strong transition-all duration-300 hover:transform hover:-translate-y-2 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Feature Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${colors.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white text-2xl" />
                </div>

                {/* Feature Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-heading font-bold text-secondary-800 group-hover:text-primary-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process Section */}
        <div className="card p-8 lg:p-12 bg-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-heading font-bold text-secondary-800 mb-4">
              How It Works
            </h3>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Getting started with TopMindCare is simple and straightforward. 
              Here's how our process works to get you the help you need.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center animate-slide-up">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto">
                  <span className="text-white text-2xl font-bold">1</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <FaCalendarCheck className="text-white text-sm" />
                </div>
              </div>
              <h4 className="text-xl font-heading font-bold text-secondary-800 mb-3">
                Schedule Consultation
              </h4>
              <p className="text-secondary-600">
                Book a free 15-minute consultation to discuss your needs and goals with our intake specialist.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center animate-slide-up animation-delay-200">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto">
                  <span className="text-white text-2xl font-bold">2</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
                  <FaUserMd className="text-white text-sm" />
                </div>
              </div>
              <h4 className="text-xl font-heading font-bold text-secondary-800 mb-3">
                Meet Your Therapist
              </h4>
              <p className="text-secondary-600">
                We'll match you with the perfect therapist based on your specific needs and preferences.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center animate-slide-up animation-delay-400">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                  <span className="text-white text-2xl font-bold">3</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-pink-400 rounded-full flex items-center justify-center">
                  <FaComments className="text-white text-sm" />
                </div>
              </div>
              <h4 className="text-xl font-heading font-bold text-secondary-800 mb-3">
                Begin Your Journey
              </h4>
              <p className="text-secondary-600">
                Start your personalized therapy sessions and begin working toward your mental wellness goals.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <button className="btn-primary text-lg px-8 py-4">
              Start Your Journey Today
            </button>
            <p className="text-secondary-500 text-sm mt-4">
              Most clients see improvement within 3-4 sessions
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-8 mt-16">
          <div className="text-center animate-fade-in">
            <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
            <div className="text-secondary-600">Support Available</div>
          </div>
          <div className="text-center animate-fade-in animation-delay-200">
            <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
            <div className="text-secondary-600">Confidential</div>
          </div>
          <div className="text-center animate-fade-in animation-delay-400">
            <div className="text-4xl font-bold text-purple-600 mb-2">98%</div>
            <div className="text-secondary-600">Client Satisfaction</div>
          </div>
          <div className="text-center animate-fade-in animation-delay-600">
            <div className="text-4xl font-bold text-orange-600 mb-2">15+</div>
            <div className="text-secondary-600">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
