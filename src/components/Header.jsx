import React, { useEffect } from 'react';
import { FaStethoscope, FaUsers, FaClock, FaShieldAlt, FaPlay } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

export const Header = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000, // длительность анимации
      once: true,     // анимация один раз
    });
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* Background with gradient and pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent"></div>
      </div>

      {/* Floating elements for visual interest */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400/10 rounded-full blur-xl" data-aos="fade-right"></div>
      <div className="absolute top-40 right-20 w-48 h-48 bg-indigo-400/10 rounded-full blur-xl" data-aos="fade-left"></div>
      <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-cyan-400/10 rounded-full blur-xl" data-aos="fade-up"></div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="container mx-auto px-6 py-6" data-aos="fade-down">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/10 backdrop-blur-sm rounded-xl">
                <FaStethoscope className="w-8 h-8 text-blue-200" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">DocConnect</h1>
                <p className="text-xs text-blue-200">Healthcare Made Simple</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-8 text-white/90">
              <a href="#search" className="hover:text-white transition-colors">Find Doctors</a>
              <a href="#doctors" className="hover:text-white transition-colors">Specialties</a>
              <a href="#" className="hover:text-white transition-colors">About</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="container mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="text-white space-y-8" data-aos="fade-right">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm" data-aos="fade-down" data-aos-delay="200">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-blue-100">500+ Doctors Available Now</span>
                </div>

                <h1 className="text-5xl lg:text-7xl font-bold leading-tight" data-aos="fade-up" data-aos-delay="400">
                  Skip the
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200">
                    Waiting Room
                  </span>
                </h1>

                <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed max-w-2xl" data-aos="fade-up" data-aos-delay="600">
                  Connect instantly with qualified healthcare professionals. Book appointments, get consultations, and receive care on your schedule.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4" data-aos="fade-up" data-aos-delay="800">
                <button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-xl">
                  Find Your Doctor
                </button>
                <button className="flex items-center gap-3 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300">
                  <FaPlay className="w-4 h-4" />
                  Watch Demo
                </button>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap items-center gap-8 pt-8 border-t border-white/20" data-aos="fade-up" data-aos-delay="1000">
                <div className="flex items-center gap-2 text-blue-200">
                  <FaClock className="w-5 h-5" />
                  <span className="font-medium">No Wait Times</span>
                </div>
                <div className="flex items-center gap-2 text-blue-200">
                  <FaUsers className="w-5 h-5" />
                  <span className="font-medium">Verified Doctors</span>
                </div>
                <div className="flex items-center gap-2 text-blue-200">
                  <FaShieldAlt className="w-5 h-5" />
                  <span className="font-medium">100% Secure</span>
                </div>
              </div>
            </div>

            {/* Right Content - Stats Cards */}
            <div className="grid grid-cols-2 gap-6" data-aos="fade-left" data-aos-delay="1200">
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300">
                <div className="text-4xl font-bold text-white mb-2">500+</div>
                <div className="text-blue-200 font-medium">Verified Doctors</div>
                <div className="text-sm text-blue-300 mt-2">Across 25+ specialties</div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 mt-8">
                <div className="text-4xl font-bold text-white mb-2">10k+</div>
                <div className="text-blue-200 font-medium">Happy Patients</div>
                <div className="text-sm text-blue-300 mt-2">Trusted worldwide</div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 -mt-4">
                <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
                <div className="text-blue-200 font-medium">Average Rating</div>
                <div className="text-sm text-blue-300 mt-2">From patient reviews</div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 mt-4">
                <div className="text-4xl font-bold text-white mb-2">24/7</div>
                <div className="text-blue-200 font-medium">Available</div>
                <div className="text-sm text-blue-300 mt-2">Round the clock care</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
