import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Donor, DonationAppointment, DonationCenter, DonationRequest } from '../models/donor.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'https://localhost:7095/api';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': token ? `Bearer ${token}` : '',
      'Content-Type': 'application/json'
    });
  }

  // Donor endpoints
  getDonors(): Observable<Donor[]> {
    return this.http.get<any>(`${this.baseUrl}/Donor`, { headers: this.getHeaders() })
      .pipe(map(response => response.$values || response));
  }

  getDonorByUserId(userId: number): Observable<Donor> {
    return this.http.get<Donor>(`${this.baseUrl}/Donor/user/${userId}`, { headers: this.getHeaders() });
  }

  // Appointment endpoints
  getAppointments(): Observable<DonationAppointment[]> {
    return this.http.get<any>(`${this.baseUrl}/DonationAppointment`, { headers: this.getHeaders() })
      .pipe(map(response => response.$values || response));
  }

  getAppointmentsByDonor(donorId: number): Observable<DonationAppointment[]> {
    return this.http.get<DonationAppointment[]>(`${this.baseUrl}/DonationAppointment/donor/${donorId}`, { headers: this.getHeaders() });
  }

  createAppointment(appointment: any): Observable<DonationAppointment> {
    return this.http.post<DonationAppointment>(`${this.baseUrl}/DonationAppointment`, appointment, { headers: this.getHeaders() });
  }

  // Center endpoints
  getDonationCenters(): Observable<DonationCenter[]> {
    return this.http.get<any>(`${this.baseUrl}/DonationCenter`, { headers: this.getHeaders() })
      .pipe(map(response => response.$values || response));
  }

  getActiveCenters(): Observable<DonationCenter[]> {
    return this.http.get<any>(`${this.baseUrl}/DonationCenter/active`, { headers: this.getHeaders() })
      .pipe(map(response => response.$values || response));
  }

  // Request endpoints
  getDonationRequests(): Observable<DonationRequest[]> {
    return this.http.get<any>(`${this.baseUrl}/DonationRequest`, { headers: this.getHeaders() })
      .pipe(map(response => response.$values || response));
  }

  getActiveRequests(): Observable<DonationRequest[]> {
    return this.http.get<DonationRequest[]>(`${this.baseUrl}/DonationRequest/active`, { headers: this.getHeaders() });
  }

  createDonationRequest(request: any): Observable<DonationRequest> {
    return this.http.post<DonationRequest>(`${this.baseUrl}/DonationRequest`, request, { headers: this.getHeaders() });
  }
}