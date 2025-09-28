export interface Donor {
  donorId: number;
  firstName: string;
  lastName: string;
  bloodType: string;
  lastDonationDate?: Date;
  userId: number;
}

export interface DonationAppointment {
  appointmentId: number;
  appointmentDate: Date;
  status: string;
  donorId: number;
  centerId: number;
  // Properties from simple API response
  donorName?: string;
  bloodType?: string;
  centerName?: string;
}

export interface DonationCenter {
  centerId: number;
  centerName: string;
  address: string;
  phone: string;
  isActive: boolean;
}

export interface DonationRequest {
  requestId: number;
  patientName: string;
  bloodTypeNeeded: string;
  unitsNeeded: number;
  status: string;
  requestDate: Date;
  // Emergency request fields
  contactNumber?: string;
  location?: string;
  details?: string;
  isEmergency?: boolean;
}