import React from 'react';
import { FaStethoscope, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaHeart, FaShieldAlt, FaClock, FaUsers } from 'react-icons/fa';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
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
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <FaFacebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <FaTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <FaLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Find Doctors</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Specializations</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Book Appointment</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Patient Portal</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Health Records</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Insurance</a></li>
            </ul>
          </div>

          {/* Specialties */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold">Popular Specialties</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Cardiology</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Dermatology</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Pediatrics</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Neurology</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Orthopedics</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Psychiatry</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                  <FaPhone className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-gray-300">24/7 Support</p>
                  <p className="font-semibold">1-800-DOC-CONNECT</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                  <FaEnvelope className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-gray-300">Email Support</p>
                  <p className="font-semibold">support@docconnect.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                  <FaMapMarkerAlt className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-gray-300">Headquarters</p>
                  <p className="font-semibold">New York, NY</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <FaShieldAlt className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold">HIPAA Compliant</p>
                <p className="text-sm text-gray-400">Your data is secure</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <FaUsers className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold">Verified Doctors</p>
                <p className="text-sm text-gray-400">Licensed professionals</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                <FaClock className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold">24/7 Available</p>
                <p className="text-sm text-gray-400">Round the clock care</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                <FaHeart className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold">Patient First</p>
                <p className="text-sm text-gray-400">Your health matters</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400">
                © 2025 DocConnect. All rights reserved. Connecting you with quality healthcare professionals.
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
