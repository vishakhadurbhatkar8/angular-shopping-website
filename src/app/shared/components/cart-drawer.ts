import { Component, inject, signal } from '@angular/core';
import { CartService } from '../../core/services/cart';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports:[RouterLink],
  templateUrl: './cart-drawer.html',
  styleUrls: ['./cart-drawer.css']
})
export class CartDrawer {
  cartSvc = inject(CartService);
  isOpen = signal(false);

  toggle() {
    this.isOpen.set(!this.isOpen());
  }
}
