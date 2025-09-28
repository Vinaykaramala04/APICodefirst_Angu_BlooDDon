import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="home">
      <!-- Navigation -->
      <nav class="navbar">
        <div class="nav-brand">
          <h2>🩸 LifeSaver Blood Bank</h2>
        </div>
        <div class="nav-links">
          <button class="btn-nav" (click)="router.navigate(['/login'])">Login</button>
          <button class="btn-nav-primary" (click)="router.navigate(['/register'])">Become a Donor</button>
        </div>
      </nav>

      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-content">
          <h1>Save Lives, Donate Blood</h1>
          <p>Every drop counts. Your donation can save up to 3 lives.</p>
          <div class="hero-buttons">
            <button class="btn-hero-primary" (click)="showEmergencyModal = true">🚨 Emergency Blood Request</button>
            <button class="btn-hero-secondary" (click)="router.navigate(['/register'])">Join as Donor</button>
          </div>
        </div>
        <div class="hero-image">
          <div class="blood-drop">🩸</div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="stats">
        <div class="stats-container">
          <div class="stat-item">
            <h3>1000+</h3>
            <p>Lives Saved</p>
          </div>
          <div class="stat-item">
            <h3>500+</h3>
            <p>Active Donors</p>
          </div>
          <div class="stat-item">
            <h3>50+</h3>
            <p>Blood Centers</p>
          </div>
          <div class="stat-item">
            <h3>24/7</h3>
            <p>Emergency Support</p>
          </div>
        </div>
      </section>

      <!-- About Section -->
      <section class="about">
        <div class="about-container">
          <h2>Why Donate Blood?</h2>
          <div class="about-grid">
            <div class="about-card">
              <div class="about-icon">❤️</div>
              <h3>Save Lives</h3>
              <p>One donation can save up to 3 lives in emergency situations.</p>
            </div>
            <div class="about-card">
              <div class="about-icon">🏥</div>
              <h3>Help Hospitals</h3>
              <p>Hospitals need constant blood supply for surgeries and treatments.</p>
            </div>
            <div class="about-card">
              <div class="about-icon">🤝</div>
              <h3>Community Support</h3>
              <p>Be part of a community that cares and helps each other.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Emergency Modal -->
      <div class="modal" *ngIf="showEmergencyModal" (click)="closeModal($event)">
        <div class="modal-content emergency-modal" (click)="$event.stopPropagation()">
          <div class="modal-header emergency-header">
            <h3>🚨 Emergency Blood Request</h3>
            <button class="btn-close" (click)="showEmergencyModal = false">×</button>
          </div>
          <div class="modal-body">
            <div class="emergency-notice">
              <p><strong>Emergency Request - No Login Required</strong></p>
              <p>Fill the form below and we'll notify all matching donors immediately.</p>
            </div>
            <form (ngSubmit)="submitEmergencyRequest()">
              <div class="form-row">
                <div class="form-group">
                  <label>Patient Name *</label>
                  <input type="text" [(ngModel)]="emergencyRequest.patientName" name="patientName" class="form-control" required>
                </div>
                <div class="form-group">
                  <label>Contact Number *</label>
                  <input type="tel" [(ngModel)]="emergencyRequest.contactNumber" name="contactNumber" class="form-control" required>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Blood Type Needed *</label>
                  <select [(ngModel)]="emergencyRequest.bloodTypeNeeded" name="bloodTypeNeeded" class="form-control" required>
                    <option value="">Select Blood Type</option>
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
                  <label>Units Needed *</label>
                  <input type="number" [(ngModel)]="emergencyRequest.unitsNeeded" name="unitsNeeded" class="form-control" min="1" max="10" required>
                </div>
              </div>
              <div class="form-group">
                <label>Hospital/Location *</label>
                <input type="text" [(ngModel)]="emergencyRequest.location" name="location" class="form-control" required>
              </div>
              <div class="form-group">
                <label>Additional Details</label>
                <textarea [(ngModel)]="emergencyRequest.details" name="details" class="form-control" rows="3" placeholder="Any additional information..."></textarea>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn-secondary" (click)="showEmergencyModal = false">Cancel</button>
                <button type="submit" class="btn-emergency">🚨 Submit Emergency Request</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <footer class="footer">
        <div class="footer-content">
          <div class="footer-section">
            <h4>🩸 LifeSaver Blood Bank</h4>
            <p>Connecting donors with those in need, 24/7.</p>
          </div>
          <div class="footer-section">
            <h4>Quick Links</h4>
            <p><a href="#" (click)="router.navigate(['/login'])">Login</a></p>
            <p><a href="#" (click)="router.navigate(['/register'])">Register</a></p>
          </div>
          <div class="footer-section">
            <h4>Emergency</h4>
            <p><a href="#" (click)="showEmergencyModal = true">Blood Request</a></p>
            <p>24/7 Support: 1800-BLOOD</p>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .home { min-height: 100vh; }
    
    .navbar { background: white; padding: 1rem 2rem; box-shadow: 0 2px 10px rgba(0,0,0,0.1); display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 100; }
    .nav-brand h2 { margin: 0; color: #e74c3c; font-weight: bold; }
    .nav-links { display: flex; gap: 1rem; }
    .btn-nav { padding: 10px 20px; background: transparent; color: #333; border: 1px solid #ddd; border-radius: 25px; cursor: pointer; transition: all 0.3s; }
    .btn-nav:hover { background: #f8f9fa; }
    .btn-nav-primary { padding: 10px 20px; background: #e74c3c; color: white; border: none; border-radius: 25px; cursor: pointer; transition: all 0.3s; }
    .btn-nav-primary:hover { background: #c0392b; }

    .hero { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 4rem 2rem; display: flex; align-items: center; justify-content: space-between; max-width: 1200px; margin: 0 auto; }
    .hero-content { flex: 1; }
    .hero-content h1 { font-size: 3rem; margin: 0 0 1rem 0; font-weight: bold; }
    .hero-content p { font-size: 1.2rem; margin: 0 0 2rem 0; opacity: 0.9; }
    .hero-buttons { display: flex; gap: 1rem; flex-wrap: wrap; }
    .btn-hero-primary { padding: 15px 30px; background: #e74c3c; color: white; border: none; border-radius: 30px; font-size: 1.1rem; cursor: pointer; transition: all 0.3s; }
    .btn-hero-primary:hover { background: #c0392b; transform: translateY(-2px); }
    .btn-hero-secondary { padding: 15px 30px; background: transparent; color: white; border: 2px solid white; border-radius: 30px; font-size: 1.1rem; cursor: pointer; transition: all 0.3s; }
    .btn-hero-secondary:hover { background: white; color: #667eea; }
    .hero-image { flex: 1; text-align: center; }
    .blood-drop { font-size: 10rem; animation: pulse 2s infinite; }

    @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }

    .stats { background: #f8f9fa; padding: 3rem 2rem; }
    .stats-container { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; }
    .stat-item { text-align: center; background: white; padding: 2rem; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
    .stat-item h3 { font-size: 2.5rem; color: #e74c3c; margin: 0 0 0.5rem 0; }
    .stat-item p { color: #666; margin: 0; }

    .about { padding: 4rem 2rem; }
    .about-container { max-width: 1200px; margin: 0 auto; text-align: center; }
    .about-container h2 { font-size: 2.5rem; color: #333; margin: 0 0 3rem 0; }
    .about-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
    .about-card { background: white; padding: 2rem; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); transition: transform 0.3s; }
    .about-card:hover { transform: translateY(-5px); }
    .about-icon { font-size: 3rem; margin-bottom: 1rem; }
    .about-card h3 { color: #333; margin: 0 0 1rem 0; }
    .about-card p { color: #666; line-height: 1.6; }

    .modal { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal-content { background: white; border-radius: 15px; width: 90%; max-width: 600px; max-height: 90vh; overflow-y: auto; }
    .emergency-modal { border-top: 5px solid #e74c3c; }
    .modal-header { padding: 1.5rem; border-bottom: 1px solid #e1e5e9; display: flex; justify-content: space-between; align-items: center; }
    .emergency-header { background: #fff5f5; }
    .emergency-header h3 { color: #e74c3c; margin: 0; }
    .btn-close { background: none; border: none; font-size: 1.5rem; cursor: pointer; }
    .modal-body { padding: 1.5rem; }
    .emergency-notice { background: #fff5f5; border: 1px solid #fed7d7; border-radius: 8px; padding: 1rem; margin-bottom: 1.5rem; }
    .emergency-notice p { margin: 0.5rem 0; color: #e74c3c; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-group { margin-bottom: 1rem; }
    .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 500; color: #333; }
    .form-control { width: 100%; padding: 10px 12px; border: 1px solid #ddd; border-radius: 8px; box-sizing: border-box; }
    .modal-footer { padding: 1.5rem; border-top: 1px solid #e1e5e9; display: flex; gap: 1rem; justify-content: flex-end; }
    .btn-secondary { padding: 10px 20px; background: #6c757d; color: white; border: none; border-radius: 8px; cursor: pointer; }
    .btn-emergency { padding: 10px 20px; background: #e74c3c; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; }

    .footer { background: #2c3e50; color: white; padding: 3rem 2rem 1rem; }
    .footer-content { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; }
    .footer-section h4 { color: #e74c3c; margin: 0 0 1rem 0; }
    .footer-section p { margin: 0.5rem 0; }
    .footer-section a { color: #bdc3c7; text-decoration: none; }
    .footer-section a:hover { color: white; }

    @media (max-width: 768px) {
      .hero { flex-direction: column; text-align: center; }
      .hero-content h1 { font-size: 2rem; }
      .form-row { grid-template-columns: 1fr; }
      .nav-links { flex-direction: column; gap: 0.5rem; }
    }
  `]
})
export class HomeComponent {
  showEmergencyModal = false;
  emergencyRequest = {
    patientName: '',
    contactNumber: '',
    bloodTypeNeeded: '',
    unitsNeeded: 1,
    location: '',
    details: ''
  };

  constructor(
    public router: Router,
    private http: HttpClient
  ) {}

  closeModal(event: Event): void {
    if (event.target === event.currentTarget) {
      this.showEmergencyModal = false;
    }
  }



  submitEmergencyRequest(): void {
    if (!this.emergencyRequest.patientName || !this.emergencyRequest.contactNumber || 
        !this.emergencyRequest.bloodTypeNeeded || !this.emergencyRequest.location) {
      alert('Please fill all required fields');
      return;
    }

    const request = {
      patientName: this.emergencyRequest.patientName,
      contactNumber: this.emergencyRequest.contactNumber,
      bloodTypeNeeded: this.emergencyRequest.bloodTypeNeeded,
      unitsNeeded: this.emergencyRequest.unitsNeeded,
      location: this.emergencyRequest.location,
      details: this.emergencyRequest.details,
      status: 'Emergency',
      requestDate: new Date().toISOString(),
      isEmergency: true
    };

    const headers: any = { 'Content-Type': 'application/json' };
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Use the new emergency endpoint
    this.http.post('https://localhost:7095/api/Auth/emergency-request', request, {
      headers: headers
    }).subscribe({
      next: (response) => {
        alert('Emergency request submitted successfully! We will notify matching donors immediately.');
        this.showEmergencyModal = false;
        this.emergencyRequest = {
          patientName: '',
          contactNumber: '',
          bloodTypeNeeded: '',
          unitsNeeded: 1,
          location: '',
          details: ''
        };
      },
      error: (error) => {
        console.error('HTTPS failed, trying HTTP:', error);
        
        // Try HTTP if HTTPS fails
        this.http.post('http://localhost:7095/api/Auth/emergency-request', request, {
          headers: headers
        }).subscribe({
          next: (response) => {
            alert('Emergency request submitted successfully! We will notify matching donors immediately.');
            this.showEmergencyModal = false;
            this.emergencyRequest = {
              patientName: '',
              contactNumber: '',
              bloodTypeNeeded: '',
              unitsNeeded: 1,
              location: '',
              details: ''
            };
          },
          error: (httpError) => {
            console.error('Both HTTPS and HTTP failed');
            console.error('HTTPS error:', error);
            console.error('HTTP error:', httpError);
            alert(`Failed to submit request. Please check if backend is running on port 7095.`);
          }
        });
      }
    });
  }
}