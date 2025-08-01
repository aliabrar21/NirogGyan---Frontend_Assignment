export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  availability: 'Available Today' | 'Fully Booked' | 'On Leave';
  rating: number;
  experience: number;
  education: string;
  hospital: string;
  consultationFee: number;
  about: string;
  schedule: {
    [key: string]: string[];
  };
  nextAvailable: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientName: string;
  email: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface AppointmentForm {
  patientName: string;
  email: string;
  date: string;
  time: string;
  phone?: string;
  reason?: string;
}