import React from 'react';
import { FaCompass, FaHeart, FaRoute } from 'react-icons/fa';
import image1 from '../assets/1.png';
import image2 from '../assets/2.png';
import image3 from '../assets/3.png';

const About = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            Why Mindery Kids?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Children learn best through play and stories. Our sessions blend gentle breathing, 
            guided imagery, and music to make mindfulness enjoyable and accessible for young minds.
          </p>
        </div>

        {/* Three Column Features */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {/* Story Meditations */}
          <div className="text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaCompass className="text-blue-600 text-2xl" />
              </div>
              <span className="inline-block bg-blue-50 text-blue-600 text-sm font-medium px-3 py-1 rounded-full mb-3">
                Story Meditations
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Guided Adventures
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Short, age-appropriate journeys that help kids calm their bodies and tame their feelings.
            </p>
          </div>

          {/* Anxiety Calm */}
          <div className="text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaHeart className="text-green-600 text-2xl" />
              </div>
              <span className="inline-block bg-green-50 text-green-600 text-sm font-medium px-3 py-1 rounded-full mb-3">
                Anxiety Calm
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Tools for Big Feelings
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Quick "reset" audios for anger, worry, pre-exam jitters, and bedtime battles.
            </p>
          </div>

          {/* Phone Holi */}
          <div className="text-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="mb-6">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaRoute className="text-purple-600 text-2xl" />
              </div>
              <span className="inline-block bg-purple-50 text-purple-600 text-sm font-medium px-3 py-1 rounded-full mb-3">
                Phone Holi
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Guides & Routines
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Weekly tips, printable charts, and simple routines you can use at home or school.
            </p>
          </div>
        </div>

        {/* Programs for Every Age Section */}
        <div className="mt-20">
          <div className="text-left mb-12 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-4">
              Programs for Every Age
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Pick a track or mix and match. Each program grows with your child.
            </p>
          </div>

          {/* Age-based Programs Grid */}
          <div className="space-y-12">
            {/* Little Explorers (4-6) */}
            <div className="grid lg:grid-cols-2 gap-8 items-center animate-slide-in-left">
              <div className="rounded-3xl overflow-hidden shadow-lg">
                <img 
                  src={image1} 
                  alt="Little Explorers - Mindfulness for kids aged 4-6" 
                  className="w-full h-96 lg:h-[450px] object-cover"
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="bg-blue-100 text-blue-600 text-sm font-medium px-3 py-1 rounded-full">
                    Little Explorers (4-6)
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Little Explorers (4-6)
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Three to five-minute stories with animal friends that teach belly-breathing, 
                  relaxing sounds, and gentle stretching.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    🏃 Cozy Corner
                  </span>
                  <span className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    🎵 Calm Music
                  </span>
                  <span className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    ⭐ Sticker Badges
                  </span>
                </div>
              </div>
            </div>

            {/* Brave Thinkers (7-10) */}
            <div className="grid lg:grid-cols-2 gap-8 items-center animate-slide-in-right">
              <div className="lg:order-2 rounded-3xl overflow-hidden shadow-lg">
                <img 
                  src={image2} 
                  alt="Brave Thinkers - Mindfulness for kids aged 7-10" 
                  className="w-full h-96 lg:h-[450px] object-cover"
                />
              </div>
              <div className="lg:order-1 space-y-4">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="bg-green-100 text-green-600 text-sm font-medium px-3 py-1 rounded-full">
                    Brave Thinkers (7-10)
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Brave Thinkers (7-10)
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Favorite stories, focus times, and kindness practices that build confidence 
                  and classroom readiness.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    🎯 Focus Time
                  </span>
                  <span className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    🙏 Gratitude Notes
                  </span>
                  <span className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    🏆 Streak Rewards
                  </span>
                </div>
              </div>
            </div>

            {/* Calm & Curious (11-14) */}
            <div className="grid lg:grid-cols-2 gap-8 items-center animate-slide-in-left">
              <div className="rounded-3xl overflow-hidden shadow-lg">
                <img 
                  src={image3} 
                  alt="Calm & Curious - Mindfulness for kids aged 11-14" 
                  className="w-full h-96 lg:h-[450px] object-cover"
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="bg-purple-100 text-purple-600 text-sm font-medium px-3 py-1 rounded-full">
                    Calm & Curious (11-14)
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Calm & Curious (11-14)
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Longer meditations, reframing thoughts, and sleep stories for deeper rest 
                  and emotional balance.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    Mindset Hubs
                  </span>
                  <span className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                     Sleep Stories
                  </span>
                  <span className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                     Goal Cards
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
