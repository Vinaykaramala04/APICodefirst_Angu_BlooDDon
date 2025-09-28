import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('Auth guard - isAuthenticated:', authService.isAuthenticated());
  console.log('Auth guard - currentUser:', authService.getCurrentUser());

  if (authService.isAuthenticated()) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};

export const donorGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const currentUser = authService.getCurrentUser();

  console.log('Donor guard - currentUser:', currentUser);

  if (currentUser && (currentUser.role === 'Donor' || currentUser.role === 'donor')) {
    return true;
  }

  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
  } else {
    router.navigate(['/admin-dashboard']);
  }
  return false;
};

export const adminGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const currentUser = authService.getCurrentUser();

  console.log('Admin guard - currentUser:', currentUser);

  if (currentUser && (currentUser.role === 'Admin' || currentUser.role === 'admin')) {
    return true;
  }

  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
  } else {
    router.navigate(['/donor-dashboard']);
  }
  return false;
};

export const roleGuard = (requiredRole: string) => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const currentUser = authService.getCurrentUser();

    if (currentUser && currentUser.role === requiredRole) {
      return true;
    }

    router.navigate(['/login']);
    return false;
  };
};