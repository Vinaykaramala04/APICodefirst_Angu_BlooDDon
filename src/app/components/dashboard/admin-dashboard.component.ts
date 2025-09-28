import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { User } from '../../models/user.model';
import { Donor, DonationAppointment, DonationCenter, DonationRequest } from '../../models/donor.model';
import { ProfilePictureComponent } from '../profile-picture/profile-picture.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ProfilePictureComponent],
  template: `
    <div class="dashboard">
      <nav class="navbar">
        <div class="nav-brand">
          <h2>🩸 Blood Donation Admin</h2>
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
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage blood donation system</p>
          </div>
          <button class="btn-primary" (click)="loadDashboardData()" style="height: fit-content;">🔄 Refresh All</button>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-info">
              <h3>{{ users.length }}</h3>
              <p>Total Donors</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">📅</div>
            <div class="stat-info">
              <h3>{{ appointments.length }}</h3>
              <p>Appointments</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🏥</div>
            <div class="stat-info">
              <h3>{{ centers.length }}</h3>
              <p>Centers</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">📋</div>
            <div class="stat-info">
              <h3>{{ requests.length }}</h3>
              <p>Requests</p>
            </div>
          </div>
        </div>

        <div class="tabs">
          <button 
            *ngFor="let tab of tabs" 
            class="tab-button"
            [class.active]="activeTab === tab.id"
            (click)="activeTab = tab.id">
            {{ tab.label }}
          </button>
        </div>

        <div class="tab-content">
          <!-- Donors Tab -->
          <div *ngIf="activeTab === 'donors'" class="card">
            <div class="card-header">
              <h3>Donor Users Management</h3>
              <button class="btn-primary" (click)="loadDashboardData()">Refresh</button>
            </div>
            <div class="card-content">
              <div class="table-container">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Registered</th>
                      <th>Profile Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let user of users">
                      <td>{{ user.username }}</td>
                      <td>{{ user.email }}</td>
                      <td><span class="blood-type">{{ user.role }}</span></td>
                      <td>{{ user.createdAt | date:'MMM dd, yyyy' }}</td>
                      <td>
                        <span class="status-badge" [class]="getDonorProfileStatus(user.userId) === 'Complete' ? 'status-active' : 'status-inactive'">
                          {{ getDonorProfileStatus(user.userId) }}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Emergency Tab -->
          <div *ngIf="activeTab === 'emergency'" class="card">
            <div class="card-header">
              <h3>🚨 Emergency Blood Requests ({{ emergencyRequests.length }})</h3>
              <button class="btn-primary" (click)="loadDashboardData()">🔄 Refresh</button>
            </div>
            <div class="card-content">
              <div class="table-container">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Contact</th>
                      <th>Blood Type</th>
                      <th>Units</th>
                      <th>Location</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let request of emergencyRequests" class="emergency-row">
                      <td><strong>{{ request.patientName }}</strong></td>
                      <td>{{ request.contactNumber }}</td>
                      <td><span class="blood-type emergency-blood">{{ request.bloodTypeNeeded }}</span></td>
                      <td><strong>{{ request.unitsNeeded }}</strong></td>
                      <td>{{ request.location }}</td>
                      <td>{{ request.requestDate | date:'MMM dd, HH:mm' }}</td>
                      <td>
                        <span class="status-badge status-emergency">
                          {{ request.status }}
                        </span>
                      </td>
                      <td>
                        <button class="btn-sm btn-success" (click)="updateRequestStatus(request, 'Fulfilled')">
                          Fulfill
                        </button>
                        <button class="btn-sm btn-primary" (click)="notifyDonors(request)" style="margin-left: 5px;">
                          Notify Donors
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div *ngIf="emergencyRequests.length === 0" style="text-align: center; padding: 2rem; color: #666;">
                  🚨 No emergency requests at the moment.
                  <br><small>Emergency requests will appear here when submitted from the home page.</small>
                </div>
              </div>
            </div>
          </div>

          <!-- Appointments Tab -->
          <div *ngIf="activeTab === 'appointments'" class="card">
            <div class="card-header">
              <h3>Appointments Management ({{ appointments.length }})</h3>
              <div>
                <button class="btn-primary" (click)="loadDashboardData()" style="margin-right: 10px;">🔄 Refresh All</button>
                <button class="btn-secondary" (click)="loadAppointmentsOnly()">📅 Refresh Appointments</button>
              </div>
            </div>
            <div class="card-content">
              <div class="table-container">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Donor Name</th>
                      <th>Blood Type</th>
                      <th>Center Name</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let appointment of appointments; trackBy: trackAppointment">
                      <td>{{ appointment.appointmentDate | date:'MMM dd, yyyy HH:mm' }}</td>
                      <td>{{ appointment.donorName || 'Unknown Donor' }}</td>
                      <td><span class="blood-type">{{ appointment.bloodType || 'N/A' }}</span></td>
                      <td>{{ appointment.centerName || 'Unknown Center' }}</td>
                      <td>
                        <span class="status-badge" [class]="'status-' + (appointment.status || 'scheduled').toLowerCase()">
                          {{ appointment.status || 'Scheduled' }}
                        </span>
                      </td>
                      <td>
                        <button class="btn-sm btn-primary" (click)="updateAppointmentStatus(appointment, 'Completed')">
                          Complete
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div *ngIf="appointments.length === 0" style="text-align: center; padding: 2rem; color: #666;">
                  📅 No appointments found. 
                  <br><small>Appointments will appear here when donors book them.</small>
                  <br><button class="btn-sm btn-primary" (click)="loadDashboardData()" style="margin-top: 10px;">🔄 Refresh Now</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Centers Tab -->
          <div *ngIf="activeTab === 'centers'" class="card">
            <div class="card-header">
              <h3>Centers Management</h3>
              <button class="btn-primary" (click)="showCenterModal = true">Add Center</button>
            </div>
            <div class="card-content">
              <div class="table-container">
                <table class="data-table">
                </table>
              </div>
            </div>
          </div>

          <!-- Centers Tab -->
          <div *ngIf="activeTab === 'centers'" class="card">
            <div class="card-header">
              <h3>Centers Management</h3>
              <button class="btn-primary" (click)="showCenterModal = true">Add Center</button>
            </div>
            <div class="card-content">
              <div class="table-container">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Address</th>
                      <th>Phone</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let center of centers">
                      <td>{{ center.centerName }}</td>
                      <td>{{ center.address }}</td>
                      <td>{{ center.phone }}</td>
                      <td>
                        <span class="status-badge" [class]="center.isActive ? 'status-active' : 'status-inactive'">
                          {{ center.isActive ? 'Active' : 'Inactive' }}
                        </span>
                      </td>
                      <td>
                        <button class="btn-sm btn-secondary" (click)="toggleCenterStatus(center)">
                          {{ center.isActive ? 'Deactivate' : 'Activate' }}
                        </button>
                        <button class="btn-sm btn-danger" (click)="deleteCenter(center.centerId)" style="margin-left: 5px;">
                          Delete
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Requests Tab -->
          <div *ngIf="activeTab === 'requests'" class="card">
            <div class="card-header">
              <h3>Blood Requests</h3>
              <button class="btn-primary" (click)="showRequestModal = true">Add Request</button>
            </div>
            <div class="card-content">
              <div class="table-container">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Blood Type</th>
                      <th>Units Needed</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let request of requests">
                      <td>{{ request.patientName }}</td>
                      <td><span class="blood-type">{{ request.bloodTypeNeeded }}</span></td>
                      <td>{{ request.unitsNeeded }}</td>
                      <td>
                        <span class="status-badge" [class]="'status-' + request.status.toLowerCase()">
                          {{ request.status }}
                        </span>
                      </td>
                      <td>{{ request.requestDate | date:'MMM dd, yyyy' }}</td>
                      <td>
                        <button class="btn-sm btn-success" (click)="updateRequestStatus(request, 'Fulfilled')">
                          Fulfill
                        </button>
                        <button class="btn-sm btn-danger" (click)="deleteRequest(request.requestId)" style="margin-left: 5px;">
                          Delete
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Center Modal -->
      <div class="modal" *ngIf="showCenterModal" (click)="closeModal($event)">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>Add New Center</h3>
            <button class="btn-close" (click)="showCenterModal = false">×</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label>Center Name</label>
              <input type="text" [(ngModel)]="newCenter.centerName" class="form-control">
            </div>
            <div class="form-group">
              <label>Address</label>
              <input type="text" [(ngModel)]="newCenter.address" class="form-control">
            </div>
            <div class="form-group">
              <label>Phone</label>
              <input type="text" [(ngModel)]="newCenter.phone" class="form-control">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-secondary" (click)="showCenterModal = false">Cancel</button>
            <button class="btn-primary" (click)="addCenter()">Add Center</button>
          </div>
        </div>
      </div>

      <!-- Request Modal -->
      <div class="modal" *ngIf="showRequestModal" (click)="closeModal($event)">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>Add Blood Request</h3>
            <button class="btn-close" (click)="showRequestModal = false">×</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label>Patient Name</label>
              <input type="text" [(ngModel)]="newRequest.patientName" class="form-control">
            </div>
            <div class="form-group">
              <label>Blood Type</label>
              <select [(ngModel)]="newRequest.bloodTypeNeeded" class="form-control">
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
            <div class="form-group">
              <label>Units Needed</label>
              <input type="number" [(ngModel)]="newRequest.unitsNeeded" class="form-control">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-secondary" (click)="showRequestModal = false">Cancel</button>
            <button class="btn-primary" (click)="addRequest()">Add Request</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      min-height: 100vh;
      background: #f8f9fa;
    }

    .navbar {
      background: white;
      padding: 1rem 2rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .nav-brand h2 {
      margin: 0;
      color: #667eea;
    }

    .nav-user {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .btn-logout {
      padding: 8px 16px;
      background: #e74c3c;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
    }

    .dashboard-content {
      padding: 2rem;
      max-width: 1400px;
      margin: 0 auto;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .stat-icon {
      font-size: 2rem;
    }

    .stat-info h3 {
      margin: 0;
      font-size: 1.5rem;
      color: #333;
    }

    .tabs {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .tab-button {
      padding: 12px 24px;
      background: white;
      border: 1px solid #ddd;
      border-radius: 8px 8px 0 0;
      cursor: pointer;
      transition: all 0.3s;
    }

    .tab-button.active {
      background: #667eea;
      color: white;
      border-color: #667eea;
    }

    .card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      overflow: hidden;
    }

    .card-header {
      padding: 1.5rem;
      border-bottom: 1px solid #e1e5e9;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .table-container {
      overflow-x: auto;
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
    }

    .data-table th,
    .data-table td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #e1e5e9;
    }

    .data-table th {
      background: #f8f9fa;
      font-weight: 600;
    }

    .blood-type {
      background: #e74c3c;
      color: white;
      padding: 4px 8px;
      border-radius: 4px;
      font-weight: bold;
    }

    .status-badge {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .status-active { background: #27ae60; color: white; }
    .status-inactive { background: #95a5a6; color: white; }
    .status-scheduled { background: #3498db; color: white; }
    .status-completed { background: #27ae60; color: white; }
    .status-cancelled { background: #e74c3c; color: white; }
    .status-open { background: #f39c12; color: white; }
    .status-emergency { background: #e74c3c; color: white; animation: blink 1s infinite; }
    .emergency-row { background: #fff5f5; border-left: 4px solid #e74c3c; }
    .emergency-blood { background: #e74c3c !important; animation: pulse 2s infinite; }
    
    @keyframes blink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0.7; } }
    @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }

    .btn-primary, .btn-secondary, .btn-sm {
      padding: 8px 16px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
    }

    .btn-primary { background: #667eea; color: white; }
    .btn-secondary { background: #6c757d; color: white; }
    .btn-danger { background: #dc3545; color: white; }
    .btn-success { background: #28a745; color: white; }
    .btn-sm { padding: 4px 8px; font-size: 12px; }

    .modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal-content {
      background: white;
      border-radius: 12px;
      width: 90%;
      max-width: 500px;
    }

    .modal-header {
      padding: 1.5rem;
      border-bottom: 1px solid #e1e5e9;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .btn-close {
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
    }

    .modal-body {
      padding: 1.5rem;
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }

    .form-control {
      width: 100%;
      padding: 8px 12px;
      border: 1px solid #ddd;
      border-radius: 6px;
      box-sizing: border-box;
    }

    .modal-footer {
      padding: 1.5rem;
      border-top: 1px solid #e1e5e9;
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  currentUser: User | null = null;
  activeTab = 'donors';
  
  users: User[] = [];
  appointments: DonationAppointment[] = [];
  centers: DonationCenter[] = [];
  requests: DonationRequest[] = [];
  donors: Donor[] = [];

  showCenterModal = false;
  showRequestModal = false;

  newCenter = { centerName: '', address: '', phone: '', isActive: true };
  newRequest = { patientName: '', bloodTypeNeeded: '', unitsNeeded: 1, status: 'Open' };

  tabs = [
    { id: 'donors', label: 'Donors' },
    { id: 'appointments', label: 'Appointments' },
    { id: 'emergency', label: '🚨 Emergency' },
    { id: 'centers', label: 'Centers' },
    { id: 'requests', label: 'Requests' }
  ];

  emergencyRequests: DonationRequest[] = [];

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser || this.currentUser.role !== 'Admin') {
      this.router.navigate(['/login']);
      return;
    }
    
    console.log('Admin dashboard initializing...');
    this.loadDashboardData();
    
    // Auto-refresh every 2 seconds for better real-time updates
    setInterval(() => {
      this.loadDashboardData();
    }, 2000);

    // Listen for appointment creation events
    window.addEventListener('storage', (event) => {
      if (event.key === 'appointmentCreated') {
        console.log('New appointment detected, refreshing...');
        this.loadDashboardData();
      }
    });
  }

  loadDashboardData(): void {
    const headers = { 'Authorization': `Bearer ${localStorage.getItem('token')}` };
    console.log('Loading dashboard data...');
    
    // Load users
    this.http.get<any>('https://localhost:7095/api/User', { headers }).subscribe({
      next: (response) => {
        const allUsers = response.$values || response || [];
        this.users = allUsers.filter((user: any) => user.role === 'Donor');
        console.log('Loaded users:', this.users.length);
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.users = [];
      }
    });

    // Load donors first
    this.http.get<any>('https://localhost:7095/api/Donor', { headers }).subscribe({
      next: (response) => {
        this.donors = response.$values || response || [];
        console.log('Loaded donors:', this.donors.length, this.donors);
        
        // Load appointments after donors are loaded
        this.loadAppointmentsWithDonors(headers);
      },
      error: (error) => {
        console.error('Error loading donors:', error);
        this.donors = [];
      }
    });

    // Load centers
    this.http.get<any>('https://localhost:7095/api/DonationCenter', { headers }).subscribe({
      next: (response) => {
        this.centers = response.$values || response || [];
        console.log('Loaded centers:', this.centers.length);
      },
      error: (error) => {
        console.error('Error loading centers:', error);
        this.centers = [];
      }
    });

    // Load requests
    this.http.get<any>('https://localhost:7095/api/DonationRequest', { headers }).subscribe({
      next: (response) => {
        const allRequests = response.$values || response || [];
        this.requests = allRequests.filter((req: any) => !req.isEmergency);
        // Load emergency requests separately
        this.loadEmergencyRequests(headers);
      },
      error: (error) => {
        console.error('Error loading requests:', error);
        this.requests = [];
        this.emergencyRequests = [];
      }
    });
  }

  loadAppointmentsWithDonors(headers: any): void {
    this.http.get<any>('https://localhost:7095/api/DonationAppointment?simple=true', { headers }).subscribe({
      next: (response) => {
        this.appointments = response.$values || response || [];
        console.log('Loaded appointments:', this.appointments.length);
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
        this.appointments = [];
      }
    });
  }

  updateAppointmentStatus(appointment: DonationAppointment, status: string): void {
    const appointmentId = appointment.appointmentId || (appointment as any).id;
    if (!appointmentId) {
      alert('Cannot update appointment: missing ID');
      return;
    }
    this.http.patch(`https://localhost:7095/api/DonationAppointment/${appointmentId}/status`, `"${status}"`, {
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    }).subscribe({
      next: () => this.loadDashboardData(),
      error: () => alert('Failed to update appointment')
    });
  }

  toggleCenterStatus(center: DonationCenter): void {
    const endpoint = center.isActive ? 'deactivate' : 'activate';
    this.http.patch(`https://localhost:7095/api/DonationCenter/${center.centerId}/${endpoint}`, {}, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    }).subscribe({
      next: () => this.loadDashboardData(),
      error: () => alert('Failed to update center')
    });
  }

  addCenter(): void {
    if (!this.newCenter.centerName || !this.newCenter.address || !this.newCenter.phone) return;
    
    this.http.post('https://localhost:7095/api/DonationCenter', this.newCenter, {
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    }).subscribe({
      next: () => {
        this.showCenterModal = false;
        this.newCenter = { centerName: '', address: '', phone: '', isActive: true };
        this.loadDashboardData();
      },
      error: () => alert('Failed to add center')
    });
  }

  addRequest(): void {
    if (this.newRequest.patientName && this.newRequest.bloodTypeNeeded && this.newRequest.unitsNeeded) {
      this.apiService.createDonationRequest(this.newRequest).subscribe({
        next: () => {
          this.showRequestModal = false;
          this.newRequest = { patientName: '', bloodTypeNeeded: '', unitsNeeded: 1, status: 'Open' };
          this.loadDashboardData();
        },
        error: (error) => console.error('Error adding request:', error)
      });
    }
  }

  deleteCenter(centerId: number): void {
    if (confirm('Are you sure you want to delete this center?')) {
      this.http.delete(`${this.apiService['baseUrl']}/DonationCenter/${centerId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      }).subscribe({
        next: () => this.loadDashboardData(),
        error: (error) => console.error('Error deleting center:', error)
      });
    }
  }

  updateRequestStatus(request: DonationRequest, status: string): void {
    this.http.patch(`${this.apiService['baseUrl']}/DonationRequest/${request.requestId}/status`, `"${status}"`, {
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    }).subscribe({
      next: () => this.loadDashboardData(),
      error: (error) => console.error('Error updating request:', error)
    });
  }

  deleteRequest(requestId: number): void {
    if (confirm('Are you sure you want to delete this request?')) {
      this.http.delete(`${this.apiService['baseUrl']}/DonationRequest/${requestId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      }).subscribe({
        next: () => this.loadDashboardData(),
        error: (error) => console.error('Error deleting request:', error)
      });
    }
  }

  closeModal(event: Event): void {
    if (event.target === event.currentTarget) {
      this.showCenterModal = false;
      this.showRequestModal = false;
    }
  }

  getDonorName(donorId: number): string {
    if (!donorId || donorId === undefined || donorId === null || donorId === 0) {
      return 'Unknown Donor (ID: ' + donorId + ')';
    }
    const donor = this.donors.find(d => d.donorId === Number(donorId));
    return donor ? `${donor.firstName} ${donor.lastName}` : `Donor ID: ${donorId}`;
  }

  getCenterName(centerId: number): string {
    if (!centerId || centerId === undefined || centerId === null || centerId === 0) {
      return 'Unknown Center (ID: ' + centerId + ')';
    }
    const center = this.centers.find(c => c.centerId === Number(centerId));
    return center ? center.centerName : `Center ID: ${centerId}`;
  }

  getDonorBloodType(donorId: number): string {
    if (!donorId || donorId === undefined || donorId === null) {
      return 'Unknown';
    }
    const donor = this.donors.find(d => d.donorId === donorId);
    return donor ? donor.bloodType : 'N/A';
  }

  getDonorProfileStatus(userId: number): string {
    const donor = this.donors.find(d => d.userId === userId);
    return donor ? 'Complete' : 'Missing';
  }

  trackAppointment(index: number, appointment: any): any {
    return appointment.appointmentId || index;
  }

  loadAppointmentsOnly(): void {
    const headers = { 'Authorization': `Bearer ${localStorage.getItem('token')}` };
    
    this.http.get<any>('https://localhost:7095/api/DonationAppointment?simple=true', { headers }).subscribe({
      next: (response) => {
        this.appointments = response.$values || response || [];
        console.log('Loaded appointments:', this.appointments.length);
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
        this.appointments = [];
      }
    });
  }

  loadEmergencyRequests(headers: any): void {
    this.http.get<any>('https://localhost:7095/api/DonationRequest/emergency', { headers }).subscribe({
      next: (response) => {
        this.emergencyRequests = response.$values || response || [];
      },
      error: (error) => {
        console.error('Error loading emergency requests:', error);
        this.emergencyRequests = [];
      }
    });
  }

  notifyDonors(request: DonationRequest): void {
    alert(`Notifying all ${request.bloodTypeNeeded} donors about emergency request for ${request.patientName}`);
    // In a real app, this would send notifications to matching donors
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