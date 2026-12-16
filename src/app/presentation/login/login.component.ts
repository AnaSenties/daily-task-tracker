import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';

/**
 * Login screen.
 * Handles credential input, validation, and calls AuthService to start a session.
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  /** FormBuilder used to create the reactive form declaratively. */
  private fb = inject(FormBuilder);

  /** AuthService provides login logic and session state. */
  private authService = inject(AuthService);

  /** Router is used to navigate to the dashboard after a successful login. */
  private router = inject(Router);

  /**
   * Reactive login form.
   * Email is required and must be valid; password is required with min length 4.
   */
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  /** Error message displayed when credentials are invalid. */
  errorMessage = '';

  /**
   * Validates the form, attempts login, and redirects to the dashboard on success.
   * The non-null assertion (!) is safe here because the form is validated first.
   */
  onSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;

      const success = this.authService.login(email!, password!);

      if (success) {
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = 'Credenciales incorrectas';
      }
    }
  }
}
