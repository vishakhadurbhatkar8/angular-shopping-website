import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./auth-shared.css']
})
export class Login {
  authSvc = inject(AuthService);
  router = inject(Router);

  email = '';
  password = '';
  error = '';

  onLogin() {
    this.authSvc.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => (this.error = err.message || 'Login failed'),
    });
  }
}
