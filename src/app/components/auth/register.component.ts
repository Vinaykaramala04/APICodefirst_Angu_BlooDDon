import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="auth-header">
          <h2>Join Us Today</h2>
          <p>Create your Blood Donation account</p>
        </div>
        
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="auth-form">
          <div class="form-columns">
            <!-- Left Column -->
            <div class="form-column">
              <div class="form-group">
                <label for="username">Username</label>
                <input 
                  type="text" 
                  id="username" 
                  formControlName="username"
                  class="form-control"
                  placeholder="Enter username"
                  [class.error]="registerForm.get('username')?.invalid && registerForm.get('username')?.touched">
                <div class="error-message" *ngIf="registerForm.get('username')?.invalid && registerForm.get('username')?.touched">
                  Username is required
                </div>
              </div>

              <div class="form-group">
                <label for="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  formControlName="email"
                  class="form-control"
                  placeholder="Enter email address"
                  [class.error]="registerForm.get('email')?.invalid && registerForm.get('email')?.touched">
                <div class="error-message" *ngIf="registerForm.get('email')?.invalid && registerForm.get('email')?.touched">
                  Valid email is required
                </div>
              </div>

              <div class="form-group">
                <label for="password">Password</label>
                <input 
                  type="password" 
                  id="password" 
                  formControlName="password"
                  class="form-control"
                  placeholder="Enter password"
                  [class.error]="registerForm.get('password')?.invalid && registerForm.get('password')?.touched">
                <div class="error-message" *ngIf="registerForm.get('password')?.invalid && registerForm.get('password')?.touched">
                  Password must be at least 6 characters
                </div>
              </div>

              <div class="form-group">
                <label for="role">Role</label>
                <select 
                  id="role" 
                  formControlName="role"
                  class="form-control"
                  (change)="onRoleChange()">
                  <option value="Donor">🩸 Donor</option>
                  <option value="Admin">👨‍💼 Admin</option>
                </select>
              </div>
            </div>

            <!-- Right Column -->
            <div class="form-column">

              <!-- Donor Profile Fields -->
              <div *ngIf="registerForm.get('role')?.value === 'Donor'" class="donor-fields">
                <div class="donor-header">
                  <span>🩸 Donor Information</span>
                </div>
                
                <div class="form-group">
                  <label for="firstName">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    formControlName="firstName"
                    class="form-control"
                    placeholder="Enter first name"
                    [class.error]="registerForm.get('firstName')?.invalid && registerForm.get('firstName')?.touched">
                  <div class="error-message" *ngIf="registerForm.get('firstName')?.invalid && registerForm.get('firstName')?.touched">
                    First name is required
                  </div>
                </div>

                <div class="form-group">
                  <label for="lastName">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    formControlName="lastName"
                    class="form-control"
                    placeholder="Enter last name"
                    [class.error]="registerForm.get('lastName')?.invalid && registerForm.get('lastName')?.touched">
                  <div class="error-message" *ngIf="registerForm.get('lastName')?.invalid && registerForm.get('lastName')?.touched">
                    Last name is required
                  </div>
                </div>

                <div class="form-group">
                  <label for="bloodType">🩸 Blood Type</label>
                  <select 
                    id="bloodType" 
                    formControlName="bloodType"
                    class="form-control"
                    [class.error]="registerForm.get('bloodType')?.invalid && registerForm.get('bloodType')?.touched">
                    <option value="">🔻 Select Blood Type</option>
                    <option value="A+">🅰️ A+</option>
                    <option value="A-">🅰️ A-</option>
                    <option value="B+">🅱️ B+</option>
                    <option value="B-">🅱️ B-</option>
                    <option value="AB+">🆎 AB+</option>
                    <option value="AB-">🆎 AB-</option>
                    <option value="O+">⭕ O+</option>
                    <option value="O-">⭕ O-</option>
                  </select>
                  <div class="error-message" *ngIf="registerForm.get('bloodType')?.invalid && registerForm.get('bloodType')?.touched">
                    Blood type is required
                  </div>
                </div>

                <div class="form-group">
                  <label for="lastDonationDate">📅 Last Donation (Optional)</label>
                  <input 
                    type="date" 
                    id="lastDonationDate" 
                    formControlName="lastDonationDate"
                    class="form-control">
                </div>
              </div>

              <!-- Placeholder for Admin -->
              <div *ngIf="registerForm.get('role')?.value === 'Admin'" class="admin-placeholder">
                <div class="placeholder-content">
                  <span class="placeholder-icon">👨‍💼</span>
                  <p>Admin Account</p>
                  <small>Administrative privileges will be granted</small>
                </div>
              </div>
            </div>
          </div>

          <div class="form-footer">
            <div class="error-message" *ngIf="errorMessage">
              {{ errorMessage }}
            </div>

            <button type="submit" class="btn-primary" [disabled]="registerForm.invalid || loading">
              <span *ngIf="loading" class="spinner"></span>
              {{ loading ? 'Creating Account...' : 'Create Account' }}
            </button>
          </div>
        </form>

        <div class="auth-footer">
          <p>Already have an account? <a routerLink="/login">Sign in here</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #e74c3c 0%, #c0392b 50%, #8e44ad 100%);
      padding: 20px;
      position: relative;
      overflow: hidden;
    }

    .auth-container::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="hearts" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M10,6 C10,3 7,1 4,3 C1,1 -2,3 -2,6 C-2,10 10,18 10,18 C10,18 22,10 22,6 C22,3 19,1 16,3 C13,1 10,3 10,6 Z" fill="rgba(255,255,255,0.05)"/></pattern></defs><rect width="100" height="100" fill="url(%23hearts)"/></svg>') repeat;
      opacity: 0.1;
    }

    .auth-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      box-shadow: 0 25px 50px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.1);
      padding: 30px;
      width: 100%;
      max-width: 900px;
      position: relative;
      z-index: 1;
    }

    .auth-header {
      text-align: center;
      margin-bottom: 25px;
      position: relative;
    }

    .auth-header::before {
      content: '🩸';
      font-size: 3rem;
      display: block;
      margin-bottom: 15px;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }

    .auth-header h2 {
      color: #2c3e50;
      margin-bottom: 8px;
      font-weight: 700;
      font-size: 2rem;
      background: linear-gradient(135deg, #e74c3c, #8e44ad);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .auth-header p {
      color: #7f8c8d;
      margin: 0;
      font-size: 1.1rem;
    }

    .form-columns {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      margin-bottom: 20px;
    }

    .form-column {
      display: flex;
      flex-direction: column;
    }

    .form-group {
      margin-bottom: 18px;
      position: relative;
    }

    label {
      display: block;
      margin-bottom: 8px;
      color: #2c3e50;
      font-weight: 600;
      font-size: 0.95rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .form-control {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid #ecf0f1;
      border-radius: 10px;
      font-size: 15px;
      transition: all 0.3s ease;
      box-sizing: border-box;
      background: #fff;
    }

    .form-control:focus {
      outline: none;
      border-color: #e74c3c;
      box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
      transform: translateY(-2px);
    }

    .form-control.error {
      border-color: #e74c3c;
      background: #fdf2f2;
    }

    .error-message {
      color: #e74c3c;
      font-size: 13px;
      margin-top: 8px;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .error-message::before {
      content: '⚠️';
      font-size: 12px;
    }

    .btn-primary {
      width: 100%;
      padding: 16px;
      background: linear-gradient(135deg, #e74c3c 0%, #c0392b 50%, #8e44ad 100%);
      color: white;
      border: none;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-top: 10px;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(231, 76, 60, 0.3);
    }

    .btn-primary:disabled {
      opacity: 0.7;
      cursor: not-allowed;
      transform: none;
    }

    .spinner {
      width: 18px;
      height: 18px;
      border: 2px solid transparent;
      border-top: 2px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .auth-footer {
      text-align: center;
      margin-top: 30px;
      padding-top: 25px;
      border-top: 2px solid #ecf0f1;
    }

    .auth-footer a {
      color: #e74c3c;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .auth-footer a:hover {
      color: #8e44ad;
      text-decoration: underline;
    }

    /* Donor fields styling */
    .donor-fields {
      background: linear-gradient(135deg, #ffeaa7, #fab1a0);
      padding: 15px;
      border-radius: 12px;
      border: 2px dashed #e17055;
      height: fit-content;
    }

    .donor-header {
      text-align: center;
      font-weight: 700;
      color: #d63031;
      margin-bottom: 15px;
      font-size: 1rem;
    }

    .admin-placeholder {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 200px;
      background: linear-gradient(135deg, #a8e6cf, #88d8c0);
      border-radius: 12px;
      border: 2px dashed #52c41a;
    }

    .placeholder-content {
      text-align: center;
    }

    .placeholder-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: 10px;
    }

    .placeholder-content p {
      margin: 5px 0;
      font-weight: 600;
      color: #2c3e50;
    }

    .placeholder-content small {
      color: #7f8c8d;
    }

    .form-footer {
      grid-column: 1 / -1;
      margin-top: 10px;
    }

    @media (max-width: 800px) {
      .auth-card {
        padding: 25px 20px;
        margin: 10px;
        max-width: 500px;
      }
      
      .form-columns {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .auth-header h2 {
        font-size: 1.7rem;
      }

      .admin-placeholder {
        height: 150px;
      }
    }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private http: HttpClient
  ) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['Donor', Validators.required],
      firstName: [''],
      lastName: [''],
      bloodType: [''],
      lastDonationDate: ['']
    });
    
    this.onRoleChange();
  }

  onRoleChange(): void {
    const role = this.registerForm.get('role')?.value;
    if (role === 'Donor') {
      this.registerForm.get('firstName')?.setValidators([Validators.required]);
      this.registerForm.get('lastName')?.setValidators([Validators.required]);
      this.registerForm.get('bloodType')?.setValidators([Validators.required]);
    } else {
      this.registerForm.get('firstName')?.clearValidators();
      this.registerForm.get('lastName')?.clearValidators();
      this.registerForm.get('bloodType')?.clearValidators();
    }
    this.registerForm.get('firstName')?.updateValueAndValidity();
    this.registerForm.get('lastName')?.updateValueAndValidity();
    this.registerForm.get('bloodType')?.updateValueAndValidity();
  }



  onSubmit(): void {
    if (this.registerForm.valid) {
      this.loading = true;
      this.errorMessage = '';
      
      const formData = this.registerForm.value;
      console.log('Registration with new backend:', formData);
      
      this.authService.register(formData).subscribe({
        next: (response) => {
          console.log('Registration successful:', response);
          
          // Store token if provided
          if (response.token) {
            localStorage.setItem('token', response.token);
          }
          
          this.loading = false;
          
          // Handle different response formats
          let user = response.user || response;
          let role = user.role || formData.role;
          
          alert('Registration successful! Welcome to LifeSaver Blood Bank!');
          
          // Navigate based on role - backend handles profile creation
          if (role.toLowerCase() === 'donor') {
            this.router.navigate(['/donor-dashboard']);
          } else {
            this.router.navigate(['/admin-dashboard']);
          }
        },
        error: (error) => {
          console.error('Registration error:', error);
          this.loading = false;
          this.errorMessage = error.error?.message || 'Registration failed. Please try again.';
        }
      });
    }
  }
}