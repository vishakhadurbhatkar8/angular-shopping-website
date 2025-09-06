import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items = signal<any[]>(this.loadFromStorage());
  items = this._items.asReadonly();

  private saveToStorage(items: any[]) {
    localStorage.setItem('cart', JSON.stringify(items));
  }

  private loadFromStorage(): any[] {
    const data = localStorage.getItem('cart');
    return data ? JSON.parse(data) : [];
  }

  add(product: any) {
    const items = this._items();
    const existing = items.find((i) => i.id === product.id);
    if (existing) {
      existing.quantity += 1;
      this._items.set([...items]);
    } else {
      this._items.set([...items, { ...product, quantity: 1 }]);
    }
    this.saveToStorage(this._items());
  }

  remove(id: number) {
    this._items.set(this._items().filter((i) => i.id !== id));
    this.saveToStorage(this._items());
  }

  clear() {
    this._items.set([]);
    localStorage.removeItem('cart');
  }

  total() {
    return this._items().reduce((sum, i) => sum + i.price * i.quantity, 0);
  }
}
