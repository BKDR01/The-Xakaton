import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { DoctorCard } from './components/DoctorCard';
import { DoctorModal } from './components/DoctorModal';
import { Footer } from './components/Footer';
import { doctors } from './data/doctors';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // Get unique specializations for filter
  const specializations = useMemo(() => {
    return Array.from(new Set(doctors.map(doctor => doctor.specialization))).sort();
  }, []);

  // Filter doctors based on search and specialization
  const filteredDoctors = useMemo(() => {
    return doctors.filter(doctor => {
      const matchesSearch = searchTerm === '' || 
        doctor.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesSpecialization = selectedSpecialization === '' ||
        doctor.specialization === selectedSpecialization;
      
      return matchesSearch && matchesSpecialization;
    });
  }, [searchTerm, selectedSpecialization]);

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setIsModalVisible(true);
  };

  const handleModalHide = () => {
    setIsModalVisible(false);
    setSelectedDoctor(null);
  };

  return (
    <div data-theme="medical" className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <div className="container mx-auto px-6 py-16">
        {/* Search Section */}
        <div className="mb-16">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            specializations={specializations}
            selectedSpecialization={selectedSpecialization}
            onSpecializationChange={setSelectedSpecialization}
          />
        </div>

        {/* Results Summary */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Available Doctors
          </h2>
          <p className="text-xl text-gray-600">
            Showing {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} 
            {selectedSpecialization && ` in ${selectedSpecialization}`}
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onSelect={handleDoctorSelect}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-8">
              <div className="text-6xl">🔍</div>
            </div>
            <h3 className="text-3xl font-bold text-gray-600 mb-4">No doctors found</h3>
            <p className="text-xl text-gray-500 mb-8 max-w-md mx-auto">
              Try adjusting your search criteria or browse all available doctors.
            </p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedSpecialization('');
              }}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Doctor Details Modal */}
      <DoctorModal
        doctor={selectedDoctor}
        visible={isModalVisible}
        onHide={handleModalHide}
      />

      <Footer />
    </div>
  );
}

export default App;
