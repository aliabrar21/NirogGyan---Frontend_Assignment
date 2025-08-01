import React, { useState, useMemo } from 'react';
import { doctors } from '../data/doctors';
import SearchBar from '../components/SearchBar';
import DoctorCard from '../components/DoctorCard';
import { Users, Clock, Award, Heart } from 'lucide-react';

const HomePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');

  const specializations = useMemo(() => {
    const specs = doctors.map(doctor => doctor.specialization);
    return [...new Set(specs)].sort();
  }, []);

  const filteredDoctors = useMemo(() => {
    return doctors.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSpecialization = !selectedSpecialization || doctor.specialization === selectedSpecialization;
      return matchesSearch && matchesSpecialization;
    });
  }, [searchTerm, selectedSpecialization]);

  const availableToday = doctors.filter(d => d.availability === 'Available Today').length;
  const totalDoctors = doctors.length;
  const avgRating = (doctors.reduce((sum, d) => sum + d.rating, 0) / doctors.length).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Your Health, Our Priority
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Book appointments with top-rated doctors instantly. Quality healthcare made accessible for everyone.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-2xl p-6">
                  <Users className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">{totalDoctors}+</div>
                  <div className="text-blue-100">Expert Doctors</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-2xl p-6">
                  <Clock className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">{availableToday}</div>
                  <div className="text-blue-100">Available Today</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-2xl p-6">
                  <Award className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">{avgRating}</div>
                  <div className="text-blue-100">Average Rating</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-2xl p-6">
                  <Heart className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">1000+</div>
                  <div className="text-blue-100">Happy Patients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedSpecialization={selectedSpecialization}
          onSpecializationChange={setSelectedSpecialization}
          specializations={specializations}
        />

        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {searchTerm || selectedSpecialization ? 'Search Results' : 'Available Doctors'}
            </h2>
            <p className="text-gray-600 mt-1">
              {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
              <Users className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No doctors found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search criteria or browse all available doctors.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedSpecialization('');
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Show All Doctors
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;