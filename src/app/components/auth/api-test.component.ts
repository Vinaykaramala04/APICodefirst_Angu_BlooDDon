import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-api-test',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 20px; max-width: 800px; margin: 20px auto;">
      <h2>API Connection Test</h2>
      
      <div style="margin-bottom: 20px;">
        <button (click)="testApiConnection()" style="padding: 10px 20px; background: #007bff; color: white; border: none; cursor: pointer; margin-right: 10px;">
          Test API Connection
        </button>
        <button (click)="testLogin()" style="padding: 10px 20px; background: #28a745; color: white; border: none; cursor: pointer; margin-right: 10px;">
          Test Login
        </button>
        <button (click)="testDonors()" style="padding: 10px 20px; background: #17a2b8; color: white; border: none; cursor: pointer;">
          Test Get Donors
        </button>
      </div>
      
      <div *ngIf="loading" style="padding: 10px; background: #fff3cd; border: 1px solid #ffeaa7;">
        Loading...
      </div>
      
      <div *ngIf="result" style="margin-top: 20px; padding: 15px; background: #d4edda; border: 1px solid #c3e6cb;">
        <h4>Success Response:</h4>
        <pre style="white-space: pre-wrap; word-wrap: break-word;">{{ result | json }}</pre>
      </div>
      
      <div *ngIf="error" style="margin-top: 20px; padding: 15px; background: #f8d7da; border: 1px solid #f5c6cb; color: #721c24;">
        <h4>Error:</h4>
        <pre style="white-space: pre-wrap; word-wrap: break-word;">{{ error | json }}</pre>
      </div>
      
      <div style="margin-top: 30px;">
        <h3>API Endpoints to Test:</h3>
        <ul>
          <li>GET https://localhost:7095/api/User</li>
          <li>GET https://localhost:7095/api/Donor</li>
          <li>GET https://localhost:7095/api/DonationCenter</li>
          <li>POST https://localhost:7095/api/Auth/login</li>
        </ul>
      </div>
      
      <div style="margin-top: 20px;">
        <h3>Test Credentials:</h3>
        <p>Try creating a test user first or use existing credentials from your database</p>
      </div>
    </div>
  `
})
export class ApiTestComponent implements OnInit {
  result: any = null;
  error: any = null;
  loading = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    console.log('API Test Component loaded');
  }

  testApiConnection(): void {
    this.loading = true;
    this.result = null;
    this.error = null;

    // Test basic API connectivity
    this.http.get('https://localhost:7095/api/User').subscribe({
      next: (response) => {
        console.log('API Connection successful:', response);
        this.result = response;
        this.loading = false;
      },
      error: (error) => {
        console.error('API Connection failed:', error);
        this.error = {
          message: error.message,
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          details: error.error
        };
        this.loading = false;
      }
    });
  }

  testLogin(): void {
    this.loading = true;
    this.result = null;
    this.error = null;

    const testCredentials = {
      username: 'testuser',
      password: 'testpass'
    };

    this.http.post('https://localhost:7095/api/Auth/login', testCredentials).subscribe({
      next: (response) => {
        console.log('Login test successful:', response);
        this.result = response;
        this.loading = false;
      },
      error: (error) => {
        console.error('Login test failed:', error);
        this.error = {
          message: error.message,
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          details: error.error
        };
        this.loading = false;
      }
    });
  }

  testDonors(): void {
    this.loading = true;
    this.result = null;
    this.error = null;

    this.http.get('https://localhost:7095/api/Donor').subscribe({
      next: (response) => {
        console.log('Donors test successful:', response);
        this.result = response;
        this.loading = false;
      },
      error: (error) => {
        console.error('Donors test failed:', error);
        this.error = {
          message: error.message,
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          details: error.error
        };
        this.loading = false;
      }
    });
  }
}