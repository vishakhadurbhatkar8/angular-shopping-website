import { Component, inject } from '@angular/core';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile {
  authSvc = inject(AuthService);

  get user() {
    return this.authSvc.user();
  }

  get isLoggedIn() {
    return this.authSvc.isLoggedIn();
  }
}
