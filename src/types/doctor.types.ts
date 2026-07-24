export interface Department {
  _id: string;
  name: string;
  description?: string;
  createdAt?: string;
}

export interface Doctor {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  photo?: string;
  specialization?: string;
  department?: string | Department;
  experience?: number;
  fee?: number;
  rating?: number;
  available?: boolean;
  // Clinic/chamber location — backends name this differently, so we accept
  // every common alias and pick whichever is present.
  address?: string;
  location?: string;
  clinicName?: string;
  hospital?: string;
  chamber?: string;
}

export interface Slot {
  _id?: string;
  time: string;
  isBooked?: boolean;
}

export interface Appointment {
  _id: string;
  doctorId: string | Doctor;
  userId: string;
  name: string;
  date: string;
  time: string;
  status?: "pending" | "accepted" | "cancelled" | "completed";
  createdAt?: string;
}

export interface DiagnosticCenter {
  _id: string;
  name: string;
  address?: string;
  latitude: number;
  longitude: number;
  distanceKm?: number;
  phone?: string;
}

export interface BookAppointmentPayload {
  doctorId: string;
  userId: string;
  name: string;
  date: string;
  time: string;
}

export interface SlotListPayload {
  doctorId: string;
  date: string;
}
