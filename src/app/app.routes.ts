import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/auth/login.component';
import { RegisterComponent } from './components/auth/register.component';
import { DonorDashboardComponent } from './components/dashboard/donor-dashboard.component';
import { AdminDashboardComponent } from './components/dashboard/admin-dashboard.component';
import { LandingComponent } from './components/shared/landing.component';
import { TestLoginComponent } from './components/auth/test-login.component';
import { ApiTestComponent } from './components/auth/api-test.component';
import { ApiDebugComponent } from './components/test/api-debug.component';
import { authGuard, donorGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'landing', component: LandingComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'test-login', component: TestLoginComponent },
  { path: 'api-test', component: ApiTestComponent },
  { path: 'debug', component: ApiDebugComponent },
  { path: 'donor-dashboard', component: DonorDashboardComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent },
  { path: '**', redirectTo: '/home' }
];