import { Routes } from '@angular/router';
import { ProductDetails } from './features/products/product-details';
import { ProductList } from './features/products/product-list';
import { Checkout } from './features/checkout/checkout';
import { Login } from './features/auth/login';
import { Signup } from './features/auth/signup';
import { Profile } from './features/profile';

export const routes: Routes = [
  { path: '', component: ProductList },
  { path: 'product/:id', component: ProductDetails },
  { path: 'checkout', component: Checkout },
  { path: 'profile', component: Profile },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: '**', redirectTo: '' }
];
