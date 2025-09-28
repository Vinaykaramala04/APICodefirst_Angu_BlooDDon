import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-api-debug',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 20px;">
      <h2>API Debug Test</h2>
      
      <button (click)="testLogin()" style="margin: 10px; padding: 10px; background: blue; color: white; border: none;">
        Test Login
      </button>
      
      <button (click)="testCenters()" style="margin: 10px; padding: 10px; background: green; color: white; border: none;">
        Test Centers
      </button>
      
      <button (click)="testDonors()" style="margin: 10px; padding: 10px; background: orange; color: white; border: none;">
        Test Donors
      </button>
      
      <div *ngIf="result" style="margin-top: 20px; padding: 15px; background: #f0f0f0; border-radius: 5px;">
        <h3>Result:</h3>
        <pre>{{ result | json }}</pre>
      </div>
      
      <div *ngIf="error" style="margin-top: 20px; padding: 15px; background: #ffebee; border-radius: 5px;">
        <h3>Error:</h3>
        <pre>{{ error | json }}</pre>
      </div>
    </div>
  `
})
export class ApiDebugComponent {
  result: any = null;
  error: any = null;

  constructor(private http: HttpClient) {}

  testLogin(): void {
    this.result = null;
    this.error = null;
    
    const credentials = { username: 'vinay', password: 'vinay@123' };
    
    this.http.post('https://localhost:7095/api/Auth/login', credentials).subscribe({
      next: (response) => {
        this.result = response;
        if ((response as any).token) {
          localStorage.setItem('token', (response as any).token);
        }
      },
      error: (error) => this.error = error
    });
  }

  testCenters(): void {
    this.result = null;
    this.error = null;
    
    const token = localStorage.getItem('token');
    const options = token ? { headers: { 'Authorization': `Bearer ${token}` } } : {};
    
    this.http.get('https://localhost:7095/api/DonationCenter', options).subscribe({
      next: (response) => this.result = response,
      error: (error) => this.error = error
    });
  }

  testDonors(): void {
    this.result = null;
    this.error = null;
    
    const token = localStorage.getItem('token');
    const options = token ? { headers: { 'Authorization': `Bearer ${token}` } } : {};
    
    this.http.get('https://localhost:7095/api/Donor', options).subscribe({
      next: (response) => this.result = response,
      error: (error) => this.error = error
    });
  }
}