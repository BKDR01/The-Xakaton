import React, { useEffect } from 'react';
import { FaStar, FaMapMarkerAlt, FaCalendarAlt, FaDollarSign, FaUserMd, FaCertificate } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

export const DoctorCard = ({ doctor, onSelect }) => {

  useEffect(() => {
    AOS.init({
      duration: 1000, // длительность анимации
      once: true,     // анимация один раз
    });
  }, []);

  return (
    <div
      id='doctors'
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
      data-aos="fade-up" // <--- добавляем анимацию
    >
      <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl overflow-hidden ring-4 ring-white shadow-lg">
              <img
                src={doctor.avatar}
                alt={`Dr. ${doctor.firstName} ${doctor.lastName}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">
              Dr. {doctor.firstName} {doctor.lastName}
            </h3>
            <p className="text-blue-600 font-semibold text-sm mb-2 flex items-center gap-1">
              <FaUserMd className="w-3 h-3" />
              {doctor.specialization}
            </p>

            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`w-3 h-3 ${i < Math.floor(doctor.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">
                {doctor.rating} ({doctor.reviewCount})
              </span>
            </div>
          </div>

          <div className="text-right">
            <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold mb-2">
              ${doctor.cost}
            </div>
            <div className="text-xs text-gray-500">per visit</div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <FaMapMarkerAlt className="w-3 h-3 text-blue-500" />
            <span className="truncate">{doctor.location}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FaCalendarAlt className="w-3 h-3 text-blue-500" />
            <span>{doctor.experience} years exp</span>
          </div>
        </div>

        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="flex items-start gap-2">
            <FaCertificate className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-blue-800 font-medium leading-relaxed">
              {doctor.achievements[0]}
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-700 mb-2">Available Days:</p>
          <div className="flex flex-wrap gap-1">
            {doctor.availability.slice(0, 4).map((day) => (
              <span key={day} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                {day.slice(0, 3)}
              </span>
            ))}
            {doctor.availability.length > 4 && (
              <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                +{doctor.availability.length - 4}
              </span>
            )}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-700 mb-2">Languages:</p>
          <div className="flex flex-wrap gap-1">
            {doctor.languages.slice(0, 2).map((language) => (
              <span key={language} className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-medium">
                {language}
              </span>
            ))}
            {doctor.languages.length > 2 && (
              <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-medium">
                +{doctor.languages.length - 2}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <button
          onClick={() => onSelect(doctor)}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform group-hover:scale-105 shadow-lg"
        >
          View Profile & Book
        </button>
      </div>
    </div>
  );
};
