import React, { useEffect } from 'react';
import { FaStethoscope, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaHeart, FaShieldAlt, FaClock, FaUsers } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

export const Footer = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6" data-aos="fade-up">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-xl">
                <FaStethoscope className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">DocConnect</h3>
                <p className="text-sm text-gray-400">Healthcare Made Simple</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Connecting patients with qualified healthcare professionals. Skip the waiting room and get the care you need, when you need it.
            </p>
            <div className="flex gap-4">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors" data-aos="zoom-in" data-aos-delay={i * 100}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6" data-aos="fade-up" data-aos-delay="200">
            <h4 className="text-xl font-bold">Quick Links</h4>
            <ul className="space-y-3">
              {['Find Doctors', 'Specializations', 'Book Appointment', 'Patient Portal', 'Health Records', 'Insurance'].map((link, i) => (
                <li key={i}><a href="#" className="text-gray-300 hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div className="space-y-6" data-aos="fade-up" data-aos-delay="400">
            <h4 className="text-xl font-bold">Popular Specialties</h4>
            <ul className="space-y-3">
              {['Cardiology', 'Dermatology', 'Pediatrics', 'Neurology', 'Orthopedics', 'Psychiatry'].map((spec, i) => (
                <li key={i}><a href="#" className="text-gray-300 hover:text-white transition-colors">{spec}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6" data-aos="fade-up" data-aos-delay="600">
            <h4 className="text-xl font-bold">Contact Us</h4>
            <div className="space-y-4">
              {[{
                icon: FaPhone,
                label: '24/7 Support',
                info: '1-800-DOC-CONNECT'
              }, {
                icon: FaEnvelope,
                label: 'Email Support',
                info: 'support@docconnect.com'
              }, {
                icon: FaMapMarkerAlt,
                label: 'Headquarters',
                info: 'New York, NY'
              }].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-gray-300">{item.label}</p>
                    <p className="font-semibold">{item.info}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[{
              icon: FaShieldAlt,
              title: 'HIPAA Compliant',
              desc: 'Your data is secure',
              color: 'bg-blue-600'
            }, {
              icon: FaUsers,
              title: 'Verified Doctors',
              desc: 'Licensed professionals',
              color: 'bg-green-600'
            }, {
              icon: FaClock,
              title: '24/7 Available',
              desc: 'Round the clock care',
              color: 'bg-purple-600'
            }, {
              icon: FaHeart,
              title: 'Patient First',
              desc: 'Your health matters',
              color: 'bg-red-600'
            }].map((item, i) => (
              <div key={i} className="flex items-center justify-center gap-3" data-aos="fade-up" data-aos-delay={i * 200}>
                <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-bold">{item.title}</p>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800" data-aos="fade-up" data-aos-delay="800">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400">
                © 2025 DocConnect. All rights reserved. Connecting you with quality healthcare professionals.
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'].map((link, i) => (
                <a key={i} href="#" className="text-gray-400 hover:text-white transition-colors">{link}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
