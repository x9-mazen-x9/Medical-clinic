export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  availableDays: string[];
  availableHours: string[];
  phone: string;
  email: string;
  bio: string;
  isActive: boolean;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  phone: string;
  email: string;
  medicalHistory: string;
  chronicDiseases: string[];
  allergies: string[];
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  reason: string;
  notes?: string;
}

export interface Medication {
  name: string;
  dosage: string;
  instructions: string;
  duration: string;
}

export interface Prescription {
  id: string;
  appointmentId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  medications: Medication[];
  notes: string;
}

export interface ClinicNotification {
  id: string;
  title: string;
  message: string;
  type: "appointment" | "prescription" | "system";
  date: string;
  read: boolean;
}
