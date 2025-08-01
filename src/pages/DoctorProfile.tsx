import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Star, MapPin, GraduationCap, Clock, DollarSign, Calendar, CheckCircle } from 'lucide-react';
import { doctors } from '../data/doctors';
import AppointmentForm from '../components/AppointmentForm';
import { AppointmentForm as AppointmentFormType } from '../types';

const DoctorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [appointmentConfirmed, setAppointmentConfirmed] = useState(false);
  const [confirmedAppointment, setConfirmedAppointment] = useState<AppointmentFormType | null>(null);

  const doctor = doctors.find(d => d.id === id);

  if (!doctor) {
    return <Navigate to="/" replace />;
  }

  const handleTimeSlotClick = (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setShowAppointmentForm(true);
  };

  const handleAppointmentSubmit = (appointmentData: AppointmentFormType) => {
    setConfirmedAppointment(appointmentData);
    setAppointmentConfirmed(true);
    setShowAppointmentForm(false);
  };

  const getNextSevenDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const getDayName = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  };

  const getAvailableSlots = (dayName: string) => {
    return doctor.schedule[dayName] || [];
  };

  if (appointmentConfirmed && confirmedAppointment) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Appointment Confirmed!</h2>
          <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
            <div className="flex items-center space-x-3 mb-3">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
                <p className="text-sm text-blue-600">{doctor.specialization}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <p><strong>Patient:</strong> {confirmedAppointment.patientName}</p>
              <p><strong>Date:</strong> {confirmedAppointment.date}</p>
              <p><strong>Time:</strong> {confirmedAppointment.time}</p>
              <p><strong>Email:</strong> {confirmedAppointment.email}</p>
            </div>
          </div>
          <p className="text-gray-600 mb-6">
            A confirmation email has been sent to your email address. Please arrive 15 minutes early for your appointment.
          </p>
          <button
            onClick={() => {
              setAppointmentConfirmed(false);
              setConfirmedAppointment(null);
            }}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-200"
          >
            Book Another Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Doctor Header */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="md:flex">
            <div className="md:w-1/3">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
            <div className="md:w-2/3 p-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{doctor.name}</h1>
                  <p className="text-xl text-blue-600 font-semibold">{doctor.specialization}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end space-x-1 mb-2">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="text-lg font-bold text-gray-900">{doctor.rating}</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    doctor.availability === 'Available Today' 
                      ? 'bg-green-100 text-green-800' 
                      : doctor.availability === 'Fully Booked'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {doctor.availability}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-5 w-5 mr-3 text-gray-400" />
                  <span>{doctor.hospital}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="h-5 w-5 mr-3 text-gray-400" />
                  <span>{doctor.experience} years experience</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <GraduationCap className="h-5 w-5 mr-3 text-gray-400" />
                  <span>{doctor.education}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <DollarSign className="h-5 w-5 mr-3 text-gray-400" />
                  <span>${doctor.consultationFee} consultation fee</span>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-sm text-gray-600 mb-1">Next Available:</p>
                <p className="font-semibold text-green-600">{doctor.nextAvailable}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* About Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">About Dr. {doctor.name.split(' ')[1]}</h2>
              <p className="text-gray-700 leading-relaxed">{doctor.about}</p>
            </div>

            {/* Schedule Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Calendar className="h-6 w-6 mr-3 text-blue-600" />
                Available Time Slots
              </h2>
              
              <div className="space-y-6">
                {getNextSevenDays().map((date, index) => {
                  const dayName = getDayName(date);
                  const slots = getAvailableSlots(dayName);
                  const dateStr = formatDate(date);
                  
                  return (
                    <div key={index} className="border-b border-gray-100 last:border-b-0 pb-6 last:pb-0">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-900">
                          {dayName}
                          <span className="text-sm text-gray-500 ml-2">
                            {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                        </h3>
                        {slots.length === 0 && (
                          <span className="text-sm text-red-600 font-medium">Not Available</span>
                        )}
                      </div>
                      
                      {slots.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                          {slots.map((time) => (
                            <button
                              key={time}
                              onClick={() => handleTimeSlotClick(dateStr, time)}
                              className="px-3 py-2 text-sm border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors duration-200"
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 text-sm">No available slots</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Book</h3>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">${doctor.consultationFee}</div>
                  <div className="text-sm text-gray-600">Consultation Fee</div>
                </div>
                
                <div className="border-t border-gray-100 pt-4">
                  <div className="text-sm text-gray-600 mb-2">Next Available:</div>
                  <div className="font-semibold text-green-600 mb-4">{doctor.nextAvailable}</div>
                </div>

                {doctor.availability === 'Available Today' && (
                  <button
                    onClick={() => {
                      const today = new Date();
                      const todayStr = formatDate(today);
                      const todayName = getDayName(today);
                      const availableSlots = getAvailableSlots(todayName);
                      if (availableSlots.length > 0) {
                        handleTimeSlotClick(todayStr, availableSlots[0]);
                      }
                    }}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-200"
                  >
                    Book Now
                  </button>
                )}

                <div className="text-xs text-gray-500 text-center">
                  * Appointment confirmation will be sent via email
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showAppointmentForm && (
        <AppointmentForm
          doctor={doctor}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          onClose={() => setShowAppointmentForm(false)}
          onSubmit={handleAppointmentSubmit}
        />
      )}
    </div>
  );
};

export default DoctorProfile;