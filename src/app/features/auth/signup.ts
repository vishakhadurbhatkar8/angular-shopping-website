import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./auth-shared.css']
})
export class Signup {
  authSvc = inject(AuthService);
  router = inject(Router);

  name = '';
  email = '';
  password = '';
  error = '';

  onSignup() {
    this.authSvc
      .signup({ name: this.name, email: this.email, password: this.password })
      .subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => (this.error = err.message || 'Signup failed'),
      });
  }
}
