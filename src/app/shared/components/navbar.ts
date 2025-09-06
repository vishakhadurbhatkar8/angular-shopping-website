import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartDrawer } from './cart-drawer';
import { CartService } from '../../core/services/cart';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CartDrawer],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  authSvc = inject(AuthService);
  cartSvc = inject(CartService);
}
