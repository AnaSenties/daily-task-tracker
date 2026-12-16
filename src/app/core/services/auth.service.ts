import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthResponse } from '../models/user.model';

/**
 * Handles authentication state and session persistence.
 * Uses a Signal as the single source of truth for the current user.
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  /** Private writable signal that holds the authenticated user or null. */
  private currentUser = signal<AuthResponse | null>(null);

  /** Public readonly signal exposed to components. */
  public user = this.currentUser.asReadonly();

  private router = inject(Router);

  constructor() {
    // Restore session on service initialization (e.g., page refresh)
    const savedUser = localStorage.getItem('auth_user');
    if (savedUser) {
      this.currentUser.set(JSON.parse(savedUser));
    }
  }

  /**
   * Simulates a login request.
   * Returns true when credentials are present; false otherwise.
   * In a real app this would call the backend and store the JWT.
   */
  login(email: string, password: string): boolean {
    if (email && password) {
      const fakeResponse: AuthResponse = {
        token: 'fake-jwt-token-12345',
        user: { id: '1', email, name: 'Ana Senties' }
      };

      this.currentUser.set(fakeResponse);
      localStorage.setItem('auth_user', JSON.stringify(fakeResponse));
      return true;
    }
    return false;
  }

  /** Clears the session and redirects to the login page. */
  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('auth_user');
    this.router.navigate(['/login']);
  }

  /** Returns true when a token is present in the current session. */
  isAuthenticated(): boolean {
    return !!this.currentUser()?.token;
  }

  /** Returns the current token or null. */
  getToken(): string | null {
    return this.currentUser()?.token || null;
  }
}
