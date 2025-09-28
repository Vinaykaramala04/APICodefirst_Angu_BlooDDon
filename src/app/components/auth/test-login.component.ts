import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-test-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="padding: 20px; max-width: 400px; margin: 50px auto;">
      <h2>Test Login</h2>
      
      <div style="margin-bottom: 20px;">
        <label>Username:</label>
        <input type="text" [(ngModel)]="username" style="width: 100%; padding: 8px; margin-top: 5px;">
      </div>
      
      <div style="margin-bottom: 20px;">
        <label>Password:</label>
        <input type="password" [(ngModel)]="password" style="width: 100%; padding: 8px; margin-top: 5px;">
      </div>
      
      <button (click)="testLogin()" style="width: 100%; padding: 10px; background: #007bff; color: white; border: none; cursor: pointer;">
        Test Login
      </button>
      
      <div *ngIf="result" style="margin-top: 20px; padding: 10px; background: #f8f9fa; border: 1px solid #ddd;">
        <h4>Result:</h4>
        <pre>{{ result | json }}</pre>
      </div>
      
      <div *ngIf="error" style="margin-top: 20px; padding: 10px; background: #f8d7da; border: 1px solid #f5c6cb; color: #721c24;">
        <h4>Error:</h4>
        <pre>{{ error | json }}</pre>
      </div>
      
      <div style="margin-top: 20px;">
        <h4>Current User:</h4>
        <pre>{{ currentUser | json }}</pre>
      </div>
      
      <div style="margin-top: 20px;">
        <button (click)="goToDonorDashboard()" style="padding: 8px 16px; margin-right: 10px;">Go to Donor Dashboard</button>
        <button (click)="goToAdminDashboard()" style="padding: 8px 16px;">Go to Admin Dashboard</button>
      </div>
    </div>
  `
})
export class TestLoginComponent {
  username = '';
  password = '';
  result: any = null;
  error: any = null;
  currentUser: any = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.updateCurrentUser();
  }

  testLogin(): void {
    this.result = null;
    this.error = null;
    
    const credentials = {
      username: this.username,
      password: this.password
    };
    
    console.log('Testing login with:', credentials);
    
    this.authService.login(credentials).subscribe({
      next: (response) => {
        console.log('Login successful:', response);
        this.result = response;
        this.updateCurrentUser();
      },
      error: (error) => {
        console.error('Login failed:', error);
        this.error = error;
      }
    });
  }
  
  updateCurrentUser(): void {
    this.currentUser = this.authService.getCurrentUser();
  }
  
  goToDonorDashboard(): void {
    this.router.navigate(['/donor-dashboard']);
  }
  
  goToAdminDashboard(): void {
    this.router.navigate(['/admin-dashboard']);
  }
}