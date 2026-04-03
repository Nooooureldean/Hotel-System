import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

export interface User {
  username: string;
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = new BehaviorSubject<User | null>(this.getUserFromStorage());
  private router = inject(Router);

  Login(username: string, password: string): boolean {
    const uname = username.trim().toLowerCase();
    const pwd = password.trim();

    let user: User | null = null;

    if (uname === 'admin' && pwd === 'admin123') {
      user = { username: 'Admin', token: 'admin-token-123' };
    } else if (uname === 'staff' && pwd === 'staff123') {
      user = { username: 'staff', token: 'staff-token-123' };
    } else {
      return false;
    }

    localStorage.setItem('user', JSON.stringify(user));
    this.currentUser.next(user);
    return true;
  }

  LogOut() {
    localStorage.removeItem('user');
    this.currentUser.next(null);
    this.router.navigateByUrl('/login');
  }

  isLogged(): boolean {
    return this.currentUser.value != null;
  }

  getToken(): string | null {
    return this.currentUser.value?.token || null;
  }

  private getUserFromStorage(): User | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}