import React from 'react';
import { FaSearch, FaFilter, FaMapMarkerAlt } from 'react-icons/fa';

export const SearchBar = ({
  searchTerm,
  onSearchChange,
  specializations,
  selectedSpecialization,
  onSpecializationChange
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-8 py-6 border-b border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Find Your Perfect Doctor</h2>
        <p className="text-gray-600">Search through our network of verified healthcare professionals</p>
      </div>

      {/* Search Form */}
      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Search */}
          <div className="lg:col-span-5 relative">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Search Doctors
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <FaSearch className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Doctor name, specialty, condition..."
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-lg"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>

          {/* Specialization Filter */}
          <div className="lg:col-span-4 relative">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Specialization
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <FaFilter className="w-4 h-4 text-gray-400" />
              </div>
              <select
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-lg appearance-none bg-white"
                value={selectedSpecialization}
                onChange={(e) => onSpecializationChange(e.target.value)}
              >
                <option value="">All Specializations</option>
                {specializations.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Location */}
          <div className="lg:col-span-3 relative">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Location
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <FaMapMarkerAlt className="w-4 h-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="City, State"
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-lg"
              />
            </div>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <p className="text-sm font-semibold text-gray-700 mb-4">Popular Searches:</p>
          <div className="flex flex-wrap gap-3">
            {['Cardiologist', 'Dermatologist', 'Pediatrician', 'Neurologist', 'Orthopedic'].map((specialty) => (
              <button
                key={specialty}
                onClick={() => onSpecializationChange(specialty)}
                className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors duration-200"
              >
                {specialty}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
