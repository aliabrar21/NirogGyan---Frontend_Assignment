import { Doctor } from '../types';

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Mitchell',
    specialization: 'Cardiologist',
    image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'Available Today',
    rating: 4.9,
    experience: 15,
    education: 'MD - Cardiology, Harvard Medical School',
    hospital: 'City General Hospital',
    consultationFee: 150,
    about: 'Dr. Sarah Mitchell is a renowned cardiologist with over 15 years of experience in treating complex heart conditions. She specializes in preventive cardiology and minimally invasive procedures.',
    schedule: {
      'Monday': ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
      'Tuesday': ['09:00', '10:00', '11:00', '14:00', '15:00'],
      'Wednesday': ['09:00', '10:00', '14:00', '15:00', '16:00'],
      'Thursday': ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
      'Friday': ['09:00', '10:00', '11:00', '14:00', '15:00'],
      'Saturday': ['09:00', '10:00', '11:00'],
      'Sunday': []
    },
    nextAvailable: 'Today at 2:00 PM'
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Neurologist',
    image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'Available Today',
    rating: 4.8,
    experience: 12,
    education: 'MD - Neurology, Johns Hopkins University',
    hospital: 'Metropolitan Medical Center',
    consultationFee: 180,
    about: 'Dr. Michael Chen is a distinguished neurologist specializing in treating neurological disorders including epilepsy, migraines, and movement disorders. He is known for his patient-centered approach.',
    schedule: {
      'Monday': ['08:00', '09:00', '10:00', '15:00', '16:00'],
      'Tuesday': ['08:00', '09:00', '10:00', '15:00', '16:00', '17:00'],
      'Wednesday': ['08:00', '09:00', '15:00', '16:00'],
      'Thursday': ['08:00', '09:00', '10:00', '15:00', '16:00', '17:00'],
      'Friday': ['08:00', '09:00', '10:00', '15:00'],
      'Saturday': ['09:00', '10:00'],
      'Sunday': []
    },
    nextAvailable: 'Today at 3:00 PM'
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrician',
    image: 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'Fully Booked',
    rating: 4.9,
    experience: 10,
    education: 'MD - Pediatrics, Stanford University',
    hospital: 'Children\'s Health Center',
    consultationFee: 120,
    about: 'Dr. Emily Rodriguez is a compassionate pediatrician dedicated to providing comprehensive healthcare for children from infancy through adolescence. She has a special interest in developmental pediatrics.',
    schedule: {
      'Monday': [],
      'Tuesday': [],
      'Wednesday': [],
      'Thursday': [],
      'Friday': [],
      'Saturday': [],
      'Sunday': []
    },
    nextAvailable: 'Tomorrow at 9:00 AM'
  },
  {
    id: '4',
    name: 'Dr. James Wilson',
    specialization: 'Orthopedic Surgeon',
    image: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'Available Today',
    rating: 4.7,
    experience: 18,
    education: 'MD - Orthopedic Surgery, Mayo Clinic',
    hospital: 'Orthopedic Specialty Institute',
    consultationFee: 200,
    about: 'Dr. James Wilson is an experienced orthopedic surgeon specializing in joint replacement, sports medicine, and trauma surgery. He has performed over 3000 successful surgeries.',
    schedule: {
      'Monday': ['07:00', '08:00', '13:00', '14:00'],
      'Tuesday': ['07:00', '08:00', '13:00', '14:00', '15:00'],
      'Wednesday': ['07:00', '08:00', '13:00', '14:00'],
      'Thursday': ['07:00', '08:00', '13:00', '14:00', '15:00'],
      'Friday': ['07:00', '08:00', '13:00'],
      'Saturday': [],
      'Sunday': []
    },
    nextAvailable: 'Today at 1:00 PM'
  },
  {
    id: '5',
    name: 'Dr. Lisa Thompson',
    specialization: 'Dermatologist',
    image: 'https://images.pexels.com/photos/5452274/pexels-photo-5452274.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'On Leave',
    rating: 4.8,
    experience: 8,
    education: 'MD - Dermatology, UCLA Medical School',
    hospital: 'Skin Care Specialists',
    consultationFee: 140,
    about: 'Dr. Lisa Thompson is a board-certified dermatologist with expertise in both medical and cosmetic dermatology. She specializes in skin cancer detection and advanced skincare treatments.',
    schedule: {
      'Monday': [],
      'Tuesday': [],
      'Wednesday': [],
      'Thursday': [],
      'Friday': [],
      'Saturday': [],
      'Sunday': []
    },
    nextAvailable: 'Next Monday at 10:00 AM'
  },
  {
    id: '6',
    name: 'Dr. Robert Kumar',
    specialization: 'General Physician',
    image: 'https://images.pexels.com/photos/5452207/pexels-photo-5452207.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'Available Today',
    rating: 4.6,
    experience: 20,
    education: 'MBBS, MD - Internal Medicine',
    hospital: 'Community Health Center',
    consultationFee: 100,
    about: 'Dr. Robert Kumar is an experienced general physician providing comprehensive primary care services. He has been serving the community for over 20 years with dedication and expertise.',
    schedule: {
      'Monday': ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'],
      'Tuesday': ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'],
      'Wednesday': ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
      'Thursday': ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'],
      'Friday': ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
      'Saturday': ['09:00', '10:00', '11:00', '12:00'],
      'Sunday': []
    },
    nextAvailable: 'Today at 2:00 PM'
  }
];