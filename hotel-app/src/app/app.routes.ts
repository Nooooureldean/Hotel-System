
import { Routes } from '@angular/router';
import { authGuardGuard } from './auth-guard-guard';

// Import all components directly
import { LoginComponent } from './components/login/login';
import { BookingList } from './components/booking-list/booking-list';
import { BookingFormComponent } from './components/booking-form/booking-form';
import { BookingDetailComponent } from './components/booking-detail/booking-detail';
import { Register } from './components/register/register';


export const routes: Routes = [
  // Login eager
  { path: 'login', component: LoginComponent },

  // Register
  { path: 'register', component: Register },

  // Bookings + authGuard
  { path: 'bookings', component: BookingList, canActivate: [authGuardGuard] },
  { path: 'bookings/new', component: BookingFormComponent, canActivate: [authGuardGuard] },
  { path: 'bookings/:id', component: BookingDetailComponent, canActivate: [authGuardGuard] },

  // fallback
  { path: '**', redirectTo: '/login' }
];