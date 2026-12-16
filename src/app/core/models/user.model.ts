/**
 * Authenticated user profile returned by the auth service.
 */
export interface User {
  id: string;
  email: string;
  name: string;
}

/**
 * Authentication response contract.
 * The token is a simulated JWT used by the guard and interceptor
 * to protect private routes in this demo.
 */
export interface AuthResponse {
  token: string;
  user: User;
}
