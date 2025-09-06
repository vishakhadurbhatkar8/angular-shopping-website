import { Component, inject } from '@angular/core';
import { CartService } from '../../core/services/cart';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css']
})
export class Checkout {
  cartSvc = inject(CartService);

  placeOrder() {
    alert('Order placed successfully ✅');
    this.cartSvc.clear();
  }
}
