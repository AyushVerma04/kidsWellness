import React from 'react';
import { FaUser, FaUsers, FaHeart, FaVideo, FaBrain, FaHandHoldingHeart } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: FaUser,
      title: "Individual Therapy",
      description: "One-on-one sessions tailored to your specific needs and goals.",
      features: ["Anxiety & Depression", "Trauma Recovery", "Life Transitions", "Personal Growth"],
      color: "blue",
      price: "$120/session"
    },
    {
      icon: FaUsers,
      title: "Family Counseling",
      description: "Strengthen family bonds and improve communication patterns.",
      features: ["Family Dynamics", "Conflict Resolution", "Parenting Support", "Relationship Building"],
      color: "green",
      price: "$150/session"
    },
    {
      icon: FaHeart,
      title: "Couples Therapy",
      description: "Rebuild trust and enhance intimacy in your relationship.",
      features: ["Communication Skills", "Conflict Resolution", "Intimacy Building", "Trust Repair"],
      color: "pink",
      price: "$140/session"
    },
    {
      icon: FaVideo,
      title: "Online Sessions",
      description: "Convenient virtual therapy from the comfort of your home.",
      features: ["Flexible Scheduling", "Secure Platform", "Same Quality Care", "No Travel Required"],
      color: "purple",
      price: "$100/session"
    },
    {
      icon: FaBrain,
      title: "Cognitive Behavioral Therapy",
      description: "Evidence-based approach to change negative thought patterns.",
      features: ["Thought Pattern Analysis", "Behavioral Changes", "Coping Strategies", "Skill Building"],
      color: "orange",
      price: "$130/session"
    },
    {
      icon: FaHandHoldingHeart,
      title: "Support Groups",
      description: "Connect with others who share similar experiences and challenges.",
      features: ["Peer Support", "Shared Experiences", "Group Activities", "Community Building"],
      color: "teal",
      price: "$60/session"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: "bg-blue-100",
        text: "text-blue-600",
        border: "border-blue-200",
        hover: "hover:border-blue-300"
      },
      green: {
        bg: "bg-green-100",
        text: "text-green-600",
        border: "border-green-200",
        hover: "hover:border-green-300"
      },
      pink: {
        bg: "bg-pink-100",
        text: "text-pink-600",
        border: "border-pink-200",
        hover: "hover:border-pink-300"
      },
      purple: {
        bg: "bg-purple-100",
        text: "text-purple-600",
        border: "border-purple-200",
        hover: "hover:border-purple-300"
      },
      orange: {
        bg: "bg-orange-100",
        text: "text-orange-600",
        border: "border-orange-200",
        hover: "hover:border-orange-300"
      },
      teal: {
        bg: "bg-teal-100",
        text: "text-teal-600",
        border: "border-teal-200",
        hover: "hover:border-teal-300"
      }
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full mb-6">
            <FaHeart className="text-sm" />
            <span className="text-sm font-medium">Our Services</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-secondary-800 mb-6">
            Comprehensive Mental
            <span className="text-gradient block">Health Services</span>
          </h2>
          <p className="text-xl text-secondary-600 leading-relaxed">
            We offer a wide range of evidence-based mental health services designed to meet 
            your unique needs and support your journey toward wellness and personal growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const colors = getColorClasses(service.color);
            
            return (
              <div
                key={index}
                className={`card p-8 border-2 ${colors.border} ${colors.hover} transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg animate-slide-up hover-lift`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Service Icon */}
                <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className={`${colors.text} text-2xl`} />
                </div>

                {/* Service Content */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-heading font-bold text-secondary-800">
                      {service.title}
                    </h3>
                    <span className={`${colors.text} font-bold text-lg`}>
                      {service.price}
                    </span>
                  </div>
                  
                  <p className="text-secondary-600 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <div className={`w-2 h-2 ${colors.text.replace('text-', 'bg-')} rounded-full`}></div>
                        <span className="text-secondary-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button className={`w-full mt-6 py-3 px-4 border-2 ${colors.border} ${colors.text} rounded-xl font-medium transition-all duration-300 hover:bg-opacity-10 ${colors.text.replace('text-', 'hover:bg-')}`}>
                    Learn More
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-16 text-center">
          <div className="card p-8 bg-gradient-to-r from-primary-50 to-accent-50 max-w-4xl mx-auto">
            <h3 className="text-2xl font-heading font-bold text-secondary-800 mb-4">
              Not Sure Which Service is Right for You?
            </h3>
            <p className="text-secondary-600 mb-6 max-w-2xl mx-auto">
              Our experienced team can help you determine the best treatment approach for your specific needs. 
              Schedule a free consultation to discuss your goals and create a personalized treatment plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Schedule Free Consultation
              </button>
              <button className="btn-outline">
                Call Us: (234) 567-890
              </button>
            </div>
          </div>
        </div>

        {/* Insurance Notice */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-4 bg-secondary-100 rounded-full px-6 py-3">
            <div className="w-8 h-8 bg-secondary-200 rounded-full flex items-center justify-center">
              <FaHandHoldingHeart className="text-secondary-600 text-sm" />
            </div>
            <span className="text-secondary-700 font-medium">
              We accept most major insurance plans and offer sliding scale fees
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
