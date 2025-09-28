import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { User } from '../../models/user.model';
import { Donor, DonationAppointment, DonationCenter } from '../../models/donor.model';
import { ProfilePictureComponent } from '../profile-picture/profile-picture.component';

@Component({
  selector: 'app-donor-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ProfilePictureComponent],
  template: `
    <div class="dashboard">
      <nav class="navbar">
        <div class="nav-brand">
          <h2>🩸 Blood Donation</h2>
        </div>
        <div class="nav-user">
          <app-profile-picture 
            [profileImageUrl]="currentUser?.profileImageUrl || null" 
            [userId]="currentUser?.userId || null"
            (imageUpdated)="onProfileImageUpdated($event)">
          </app-profile-picture>
          <div class="user-info">
            <span>Welcome, {{ currentUser?.username }}</span>
            <button class="btn-logout" (click)="logout()">Logout</button>
          </div>
        </div>
      </nav>

      <div class="dashboard-content">
        <div class="dashboard-header">
          <h1>Donor Dashboard</h1>
          <p>Manage your donations and appointments</p>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">📅</div>
            <div class="stat-info">
              <h3>{{ appointments.length }}</h3>
              <p>Total Appointments</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🩸</div>
            <div class="stat-info">
              <h3>{{ donor?.bloodType || 'B+' }}</h3>
              <p>Blood Type</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">📍</div>
            <div class="stat-info">
              <h3>{{ centers.length }}</h3>
              <p>Available Centers</p>
            </div>
          </div>
          <div class="stat-card emergency-stat" *ngIf="emergencyRequests.length > 0">
            <div class="stat-icon">🚨</div>
            <div class="stat-info">
              <h3>{{ emergencyRequests.length }}</h3>
              <p>Emergency Requests</p>
            </div>
          </div>
        </div>

        <!-- Emergency Requests Section -->
        <div class="emergency-section" *ngIf="emergencyRequests.length > 0">
          <div class="card emergency-card">
            <div class="card-header emergency-header">
              <h3>🚨 Emergency Blood Requests - Your Help Needed!</h3>
            </div>
            <div class="card-content">
              <div *ngFor="let request of emergencyRequests" class="emergency-item">
                <div class="emergency-info">
                  <h4>{{ request.patientName }}</h4>
                  <p><strong>Blood Type:</strong> <span class="blood-type-emergency">{{ request.bloodTypeNeeded }}</span></p>
                  <p><strong>Units Needed:</strong> {{ request.unitsNeeded }}</p>
                  <p><strong>Location:</strong> {{ request.location }}</p>
                  <p><strong>Contact:</strong> {{ request.contactNumber }}</p>
                  <p *ngIf="request.details"><strong>Details:</strong> {{ request.details }}</p>
                  <p><strong>Time:</strong> {{ request.requestDate | date:'MMM dd, yyyy HH:mm' }}</p>
                </div>
                <div class="emergency-actions">
                  <button class="btn-emergency" (click)="respondToEmergency(request)">
                    🩸 I Can Help!
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="content-grid">
          <div class="card">
            <div class="card-header">
              <h3>My Appointments</h3>
              <button class="btn-primary" (click)="openBookingModal()">Book New</button>
            </div>
            <div class="card-content">
              <div *ngIf="appointments.length === 0" class="empty-state">
                <p>No appointments scheduled</p>
              </div>
              <div *ngFor="let appointment of appointments" class="appointment-item">
                <div class="appointment-date">
                  {{ appointment.appointmentDate | date:'MMM dd, yyyy HH:mm' }}
                </div>
                <div class="appointment-status status-scheduled">
                  {{ appointment.status }}
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3>Donation Centers</h3>
            </div>
            <div class="card-content">
              <div *ngFor="let center of centers" class="center-item">
                <div class="center-info">
                  <h4>{{ center.centerName }}</h4>
                  <p>{{ center.address }}</p>
                  <p>📞 {{ center.phone }}</p>
                </div>
                <div class="center-status">
                  <span class="status-active">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Booking Modal -->
      <div class="modal" *ngIf="showBookingModal" (click)="closeModal($event)">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>Book Appointment</h3>
            <button class="btn-close" (click)="showBookingModal = false">×</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label>Select Center</label>
              <select [(ngModel)]="selectedCenterId" class="form-control">
                <option value="">Choose a center</option>
                <option *ngFor="let center of centers" [value]="center.centerId">
                  {{ center.centerName }} - {{ center.address }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label>Appointment Date</label>
              <input type="datetime-local" [(ngModel)]="selectedDate" class="form-control">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-secondary" (click)="showBookingModal = false">Cancel</button>
            <button class="btn-primary" (click)="bookAppointment()" [disabled]="!selectedCenterId || !selectedDate">
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { min-height: 100vh; background: #f8f9fa; }
    .navbar { background: white; padding: 1rem 2rem; box-shadow: 0 2px 4px rgba(0,0,0,0.1); display: flex; justify-content: space-between; align-items: center; }
    .nav-brand h2 { margin: 0; color: #667eea; }
    .nav-user { display: flex; align-items: center; gap: 1rem; }
    .user-info { display: flex; align-items: center; gap: 1rem; }
    .btn-logout { padding: 8px 16px; background: #e74c3c; color: white; border: none; border-radius: 6px; cursor: pointer; }
    .dashboard-content { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    .dashboard-header { margin-bottom: 2rem; }
    .dashboard-header h1 { margin: 0 0 0.5rem 0; color: #333; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
    .stat-card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); display: flex; align-items: center; gap: 1rem; }
    .stat-icon { font-size: 2rem; }
    .stat-info h3 { margin: 0; font-size: 1.5rem; color: #333; }
    .stat-info p { margin: 0; color: #666; }
    .content-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
    .card { background: white; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); overflow: hidden; }
    .card-header { padding: 1.5rem; border-bottom: 1px solid #e1e5e9; display: flex; justify-content: space-between; align-items: center; }
    .card-header h3 { margin: 0; color: #333; }
    .btn-primary { padding: 8px 16px; background: #667eea; color: white; border: none; border-radius: 6px; cursor: pointer; }
    .btn-secondary { padding: 8px 16px; background: #6c757d; color: white; border: none; border-radius: 6px; cursor: pointer; }
    .card-content { padding: 1.5rem; }
    .appointment-item, .center-item { padding: 1rem; border: 1px solid #e1e5e9; border-radius: 8px; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center; }
    .status-scheduled { background: #3498db; color: white; padding: 4px 8px; border-radius: 4px; }
    .status-active { background: #27ae60; color: white; padding: 4px 8px; border-radius: 4px; }
    .empty-state { text-align: center; color: #666; padding: 2rem; }
    .modal { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal-content { background: white; border-radius: 12px; width: 90%; max-width: 500px; }
    .modal-header { padding: 1.5rem; border-bottom: 1px solid #e1e5e9; display: flex; justify-content: space-between; align-items: center; }
    .btn-close { background: none; border: none; font-size: 1.5rem; cursor: pointer; }
    .modal-body { padding: 1.5rem; }
    .form-group { margin-bottom: 1rem; }
    .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 500; }
    .form-control { width: 100%; padding: 8px 12px; border: 1px solid #ddd; border-radius: 6px; box-sizing: border-box; }
    .modal-footer { padding: 1.5rem; border-top: 1px solid #e1e5e9; display: flex; gap: 1rem; justify-content: flex-end; }
    
    .emergency-stat { background: linear-gradient(135deg, #e74c3c, #c0392b); color: white; animation: pulse 2s infinite; }
    .emergency-section { margin-bottom: 2rem; }
    .emergency-card { border-left: 5px solid #e74c3c; }
    .emergency-header { background: #fff5f5; color: #e74c3c; }
    .emergency-item { background: #fff5f5; border: 2px solid #fed7d7; border-radius: 12px; padding: 1.5rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center; }
    .emergency-info h4 { color: #e74c3c; margin: 0 0 0.5rem 0; }
    .emergency-info p { margin: 0.25rem 0; }
    .blood-type-emergency { background: #e74c3c; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold; }
    .btn-emergency { padding: 12px 24px; background: #e74c3c; color: white; border: none; border-radius: 25px; cursor: pointer; font-weight: bold; transition: all 0.3s; }
    .btn-emergency:hover { background: #c0392b; transform: translateY(-2px); }
    
    @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
    @media (max-width: 768px) { .content-grid { grid-template-columns: 1fr; } .dashboard-content { padding: 1rem; } .emergency-item { flex-direction: column; text-align: center; } .emergency-actions { margin-top: 1rem; } }
  `]
})
export class DonorDashboardComponent implements OnInit {
  currentUser: User | null = null;
  donor: Donor | null = null;
  appointments: DonationAppointment[] = [];
  emergencyRequests: any[] = [];
  centers: DonationCenter[] = [
    { centerId: 1, centerName: 'Central Blood Bank', address: 'Bengaluru', phone: '080-12345678', isActive: true },
    { centerId: 2, centerName: 'Bangalore Blood Donation', address: 'Kaverappa Layout', phone: '8106353089', isActive: true },
    { centerId: 4, centerName: 'kaverappa blood bank', address: 'kadubeesanahali', phone: '5678909876', isActive: true },
    { centerId: 5, centerName: 'banglore blood bank', address: 'banglore', phone: '3456789009', isActive: true },
    { centerId: 6, centerName: 'banglore blood bank', address: 'banglore', phone: '34567898', isActive: true },
    { centerId: 8, centerName: 'Kanini Blood Bank', address: 'bay2', phone: '3456789', isActive: true },
    { centerId: 9, centerName: 'mounika blood donation bank', address: 'dfghjk', phone: '34567890', isActive: true },
    { centerId: 10, centerName: 'tin factory blood bank', address: 'tin factory', phone: '3456789', isActive: true }
  ];
  showBookingModal = false;
  selectedCenterId = '';
  selectedDate = '';

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadDonorInfo();
    this.loadAppointments();
    this.loadCenters();
    this.loadEmergencyRequests();
    
    // Auto-refresh emergency requests every 30 seconds
    setInterval(() => {
      this.loadEmergencyRequests();
    }, 30000);
  }

  loadAppointments(): void {
    if (this.donor) {
      this.http.get<any>(`https://localhost:7095/api/DonationAppointment/donor/${this.donor.donorId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      }).subscribe({
        next: (response) => {
          this.appointments = response.$values || response || [];
        },
        error: () => this.appointments = []
      });
    }
  }

  loadCenters(): void {
    this.http.get<any>('https://localhost:7095/api/DonationCenter', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    }).subscribe({
      next: (response) => {
        const apiCenters = (response.$values || response || []).filter((c: any) => c.isActive);
        if (apiCenters.length > 0) {
          this.centers = apiCenters;
        }
      },
      error: () => console.log('Using fallback centers')
    });
  }

  bookAppointment(): void {
    if (!this.selectedCenterId || !this.selectedDate || !this.donor) {
      alert('Please ensure all fields are filled and donor profile is loaded.');
      return;
    }
    
    const centerId = parseInt(this.selectedCenterId);
    if (isNaN(centerId) || centerId <= 0) {
      alert('Please select a valid donation center.');
      return;
    }
    
    if (!this.donor.donorId || this.donor.donorId <= 0) {
      alert('Invalid donor profile. Please refresh and try again.');
      return;
    }
    
    const appointmentDate = new Date(this.selectedDate);
    appointmentDate.setSeconds(Math.floor(Math.random() * 60));
    
    const appointment = {
      appointmentDate: appointmentDate.toISOString(),
      status: 'Scheduled',
      donorId: Number(this.donor.donorId),
      centerId: Number(centerId)
    };

    console.log('Booking appointment:', appointment);
    
    this.http.post('https://localhost:7095/api/DonationAppointment', appointment, {
      headers: { 
        'Content-Type': 'application/json', 
        'Authorization': `Bearer ${localStorage.getItem('token')}` 
      }
    }).subscribe({
      next: (response: any) => {
        console.log('Appointment created:', response);
        this.showBookingModal = false;
        this.selectedCenterId = '';
        this.selectedDate = '';
        this.loadAppointments();
        localStorage.setItem('appointmentCreated', Date.now().toString());
        alert('Appointment booked successfully!');
      },
      error: (error) => {
        console.error('Booking error:', error);
        if (error.status === 409) {
          alert('Conflict: You may already have an appointment at this exact time. Please try a different time.');
        } else if (error.status === 404) {
          alert('Donor profile not found. Please contact admin.');
        } else if (error.status === 400) {
          alert('Invalid appointment data. Please check your inputs.');
        } else {
          const errorMsg = error.error?.message || error.message || 'Failed to book appointment';
          alert(`Failed to book appointment: ${errorMsg}`);
        }
      }
    });
  }

  openBookingModal(): void {
    this.showBookingModal = true;
  }

  closeModal(event: Event): void {
    if (event.target === event.currentTarget) {
      this.showBookingModal = false;
    }
  }

  loadDonorInfo(): void {
    if (this.currentUser) {
      console.log('Loading donor for user ID:', this.currentUser.userId);
      this.http.get<any>(`https://localhost:7095/api/Donor/user/${this.currentUser.userId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      }).subscribe({
        next: (response) => {
          this.donor = response;
          console.log('Donor loaded:', this.donor);
          this.loadAppointments();
        },
        error: (error) => {
          console.error('Failed to load donor info:', error);
          alert('No donor profile found. Please contact admin to create your donor profile.');
        }
      });
    }
  }



  loadEmergencyRequests(): void {
    this.http.get<any>('https://localhost:7095/api/DonationRequest/emergency', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    }).subscribe({
      next: (response) => {
        const allRequests = response.$values || response || [];
        this.emergencyRequests = allRequests.filter((req: any) => 
          this.donor && req.bloodTypeNeeded === this.donor.bloodType
        );
      },
      error: () => this.emergencyRequests = []
    });
  }

  respondToEmergency(request: any): void {
    const response = confirm(`Do you want to help ${request.patientName} who needs ${request.bloodTypeNeeded} blood?\n\nLocation: ${request.location}\nContact: ${request.contactNumber}`);
    if (response) {
      alert(`Thank you! Please contact ${request.contactNumber} directly or visit ${request.location}`);
    }
  }

  onProfileImageUpdated(imageUrl: string): void {
    if (this.currentUser) {
      this.currentUser.profileImageUrl = imageUrl;
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}