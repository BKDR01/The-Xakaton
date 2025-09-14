import React from 'react';
import { Dialog } from 'primereact/dialog';
import { FaStar, FaMapMarkerAlt, FaCalendarAlt, FaPhone, FaEnvelope, FaGraduationCap, FaAward, FaLanguage, FaTimes, FaClock, FaUserMd, FaCertificate } from 'react-icons/fa';

export const DoctorModal = ({ doctor, visible, onHide }) => {
  if (!doctor) return null;

  const startYear = new Date(doctor.startDate).getFullYear();

  return (
    <Dialog
      visible={visible}
      onHide={onHide}
      className="w-full max-w-6xl mx-4 z-[10]"
      showHeader={false}
      modal
      blockScroll
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white bg-opacity-5 rounded-full -translate-y-48 translate-x-48"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white bg-opacity-5 rounded-full translate-y-32 -translate-x-32"></div>
          
          <button 
            onClick={onHide}
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors z-10 bg-white/10 backdrop-blur-sm p-2 rounded-full hover:bg-white/20"
          >
            <FaTimes className="w-5 h-5" />
          </button>
          
          <div className="relative z-10 p-8">
            <div className="flex items-start gap-8">
              <div className="relative">
                <div className="w-32 h-32 rounded-3xl overflow-hidden ring-4 ring-white/30 shadow-2xl">
                  <img 
                    src={doctor.avatar} 
                    alt={`Dr. ${doctor.firstName} ${doctor.lastName}`} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 bg-green-500 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              
              <div className="flex-1 space-y-4">
                <div>
                  <h2 className="text-4xl font-bold mb-2">
                    Dr. {doctor.firstName} {doctor.lastName}
                  </h2>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                      <FaUserMd className="w-4 h-4" />
                      <span className="font-semibold">{doctor.specialization}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                      <FaClock className="w-4 h-4" />
                      <span>{doctor.experience} years experience</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={`w-4 h-4 ${i < Math.floor(doctor.rating) ? 'text-yellow-400' : 'text-white/30'}`} 
                        />
                      ))}
                    </div>
                    <span className="font-semibold">{doctor.rating} ({doctor.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="w-4 h-4" />
                    <span>{doctor.location}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right space-y-3">
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                  <div className="text-3xl font-bold text-green-200 mb-1">
                    ${doctor.cost}
                  </div>
                  <div className="text-sm text-blue-100">per consultation</div>
                </div>
                <div className="text-sm text-blue-200">
                  Practicing since {startYear}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Contact */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
                <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                  <FaPhone className="w-5 h-5 text-blue-600" />
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-white rounded-xl">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <FaPhone className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-semibold text-gray-800">{doctor.phoneNumber}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-xl">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <FaEnvelope className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold text-gray-800 text-sm">{doctor.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-xl">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <FaMapMarkerAlt className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Location</p>
                      <p className="font-semibold text-gray-800">{doctor.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Availability */}
              <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                  <FaCalendarAlt className="w-5 h-5 text-green-600" />
                  Availability
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {doctor.availability.map((day) => (
                    <div key={day} className="bg-white p-3 rounded-xl text-center">
                      <span className="font-semibold text-gray-800">{day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                  <FaLanguage className="w-5 h-5 text-indigo-600" />
                  Languages
                </h3>
                <div className="flex flex-wrap gap-2">
                  {doctor.languages.map((language) => (
                    <span key={language} className="bg-white px-4 py-2 rounded-full font-semibold text-gray-800 border border-indigo-200">
                      {language}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Middle Column */}
            <div className="space-y-6">
              {/* About */}
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <h3 className="text-xl font-bold mb-4 text-gray-800">About Dr. {doctor.lastName}</h3>
                <p className="text-gray-700 leading-relaxed">{doctor.about}</p>
              </div>

              {/* Education */}
              <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100">
                <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                  <FaGraduationCap className="w-5 h-5 text-yellow-600" />
                  Education
                </h3>
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-semibold text-gray-800">{doctor.education}</p>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
                <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                  <FaAward className="w-5 h-5 text-orange-600" />
                  Achievements & Certifications
                </h3>
                <div className="space-y-3">
                  {doctor.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-xl">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <FaCertificate className="w-3 h-3 text-orange-600" />
                      </div>
                      <span className="text-gray-700 font-medium leading-relaxed">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-200">
          <div className="text-center sm:text-left">
            <p className="text-gray-600 text-sm">Ready to book an appointment?</p>
            <p className="font-semibold text-gray-800">Call now or book online</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={onHide}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
            >
              Close
            </button>
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg">
              Book Appointment Now
            </button>
          </div>
        </div>
      </div>
    </Dialog>
  );
};
